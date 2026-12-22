const postForm = document.getElementById("postForm");

const platformInput = document.getElementById("platform");
const dateInput = document.getElementById("date");
const captionInput = document.getElementById("caption");
const statusInput = document.getElementById("status");

const postsContainer = document.getElementById("postsContainer");
const filterPlatform = document.getElementById("filterPlatform");

const mediaFile = document.getElementById("mediaFile");
const mediaPreview = document.getElementById("mediaPreview");

const calendarStrip = document.getElementById("calendarStrip");
const calendarMonth = document.getElementById("calendarMonth");
const selectedDateText = document.getElementById("selectedDateText");
let posts = JSON.parse(localStorage.getItem("posts")) || [];

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}
function formatDate(date) {
    const year = date.getFullYear();

    const month = String(date.getMonth() + 1).padStart(2, "0");

    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getStartOfWeek(date) {
    const result = new Date(date);

    const day = result.getDay();

    const difference = day === 0 ? -6 : 1 - day;

    result.setDate(result.getDate() + difference);

    result.setHours(0, 0, 0, 0);

    return result;
}

let selectedDate = new Date();

selectedDate.setHours(0, 0, 0, 0);

let calendarStart = getStartOfWeek(selectedDate);
function openMediaDB() {
    return new Promise((resolve, reject) => {

        const request = indexedDB.open("PlanlyMedia", 1);

        request.onupgradeneeded = function() {

            const db = request.result;

            if (!db.objectStoreNames.contains("media")) {
                db.createObjectStore("media");
            }
        };

        request.onsuccess = function() {
            resolve(request.result);
        };

        request.onerror = function() {
            reject(request.error);
        };

    });
}


async function saveMedia(id, file) {

    const db = await openMediaDB();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction("media", "readwrite");

        transaction.objectStore("media").put(file, id);

        transaction.oncomplete = function() {
            db.close();
            resolve();
        };

        transaction.onerror = function() {
            db.close();
            reject(transaction.error);
        };

    });
}


async function getMedia(id) {

    const db = await openMediaDB();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction("media", "readonly");

        const request = transaction.objectStore("media").get(id);

        request.onsuccess = function() {

            const result = request.result;

            db.close();

            resolve(result);
        };

        request.onerror = function() {

            db.close();

            reject(request.error);
        };

    });
}
async function deleteMedia(id) {
    const db = await openMediaDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction("media", "readwrite");

        transaction.objectStore("media").delete(id);

        transaction.oncomplete = function() {
            db.close();
            resolve();
        };

        transaction.onerror = function() {
            db.close();
            reject(transaction.error);
        };
    });
}


let selectedMedia = null;
let previewURL = null;

mediaFile.addEventListener("change", function() {

    const file = mediaFile.files[0];

    if (!file) return;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "video/mp4",
        "video/webm"
    ];

    if (!allowedTypes.includes(file.type)) {

        alert("Please choose a supported photo or video.");

        mediaFile.value = "";

        return;
    }

    if (file.size > 50 * 1024 * 1024) {

        alert("Please choose a file smaller than 50 MB.");

        mediaFile.value = "";

        return;
    }

    selectedMedia = file;

    mediaPreview.innerHTML = "";

    if (previewURL) {
        URL.revokeObjectURL(previewURL);
    }

    previewURL = URL.createObjectURL(file);

    let preview;

    if (file.type.startsWith("image/")) {

        preview = document.createElement("img");

    } else {

        preview = document.createElement("video");

        preview.controls = true;
    }

    preview.src = previewURL;

    mediaPreview.appendChild(preview);


    const removeButton = document.createElement("button");

    removeButton.type = "button";

    removeButton.textContent = "Remove Media";

    removeButton.className = "remove-media";

    removeButton.addEventListener("click", function() {

        clearSelectedMedia();

    });

    mediaPreview.appendChild(removeButton);

});


function clearSelectedMedia() {

    if (previewURL) {
        URL.revokeObjectURL(previewURL);
    }

    previewURL = null;

    selectedMedia = null;

    mediaFile.value = "";

    mediaPreview.innerHTML = "";
}
function renderCalendar() {

    calendarStrip.innerHTML = "";

    calendarMonth.textContent =
        calendarStart.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });


    for (let i = 0; i < 7; i++) {

        const date = new Date(calendarStart);

        date.setDate(calendarStart.getDate() + i);

        const dateString = formatDate(date);

        const day = document.createElement("div");

        day.className = "calendar-day";
        if (dateString === formatDate(selectedDate)) {

            day.classList.add("active");

        }

        if (dateString === formatDate(new Date())) {

            day.classList.add("today");

        }
    
        const dayName = document.createElement("span");

        dayName.className = "day-name";

        dayName.textContent = date.toLocaleDateString("en-US", {
            weekday: "short"
        });


        const dayNumber = document.createElement("span");

        dayNumber.className = "day-number";

        dayNumber.textContent = date.getDate();


        day.append(dayName, dayNumber);


        const hasPost = posts.some(function(post) {

            return post.date === dateString;

        });


        if (hasPost) {

            const dot = document.createElement("div");

            dot.className = "post-dot";

            day.appendChild(dot);

        }

        day.addEventListener("click", function() {

            selectedDate = new Date(date);

            dateInput.value = formatDate(date);

            renderCalendar();

            displayPosts();

        });


        calendarStrip.appendChild(day);

    }

}


document.getElementById("prevWeek").addEventListener("click", function() {

    calendarStart.setDate(calendarStart.getDate() - 7);

    renderCalendar();

});


document.getElementById("nextWeek").addEventListener("click", function() {

    calendarStart.setDate(calendarStart.getDate() + 7);

    renderCalendar();

});

async function displayPosts() {

    postsContainer.innerHTML = "";

    const selectedPlatform = filterPlatform.value;

    const selectedDateString = formatDate(selectedDate);


    selectedDateText.textContent =
        selectedDate.toLocaleDateString("en-US", {
            weekday: "long",
            day: "numeric",
            month: "long"
        });


    const filteredPosts = posts.filter(function(post) {

        return post.date === selectedDateString &&
            (selectedPlatform === "All" ||
             post.platform === selectedPlatform);

    });


    if (filteredPosts.length === 0) {

        const emptyState = document.createElement("div");

        emptyState.className = "empty-state";

        emptyState.innerHTML = `
            <h3>No posts scheduled</h3>
            <p>There are no posts for this date.</p>
        `;

        postsContainer.appendChild(emptyState);

        return;
    }


    for (const post of filteredPosts) {

        const card = document.createElement("div");

        card.className = "post-card";


        const heading = document.createElement("h3");

        heading.textContent = post.platform;


        const date = document.createElement("p");

        date.textContent = "📅 " + post.date;


        const caption = document.createElement("p");

        caption.textContent = post.caption;


        const status = document.createElement("span");

        status.className = "post-status";

        status.textContent = post.status;


        card.append(heading, date);
        if (post.mediaId) {

            try {

                const file = await getMedia(post.mediaId);

                if (file) {

                    const mediaURL = URL.createObjectURL(file);

                    let media;

                    if (file.type.startsWith("video/")) {

                        media = document.createElement("video");

                        media.controls = true;

                    } else {

                        media = document.createElement("img");

                    }

                    media.src = mediaURL;

                    media.className = "post-media";

                    card.appendChild(media);

                    media.addEventListener("error", function() {
                        URL.revokeObjectURL(mediaURL);
                    }, { once: true });

                }

            } catch (error) {

                console.error("Media loading error:", error);

            }

        }


        card.append(caption, status);

// Delete button
const deleteButton = document.createElement("button");

deleteButton.textContent = "Delete Post";
deleteButton.className = "delete-post-btn";

deleteButton.addEventListener("click", async function() {

    const confirmDelete = confirm(
        "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) return;

    try {
        if (post.mediaId) {
            await deleteMedia(post.mediaId);
        }

        posts = posts.filter(function(item) {
            return item.id !== post.id;
        });

        savePosts();

        renderCalendar();

        await displayPosts();

    } catch (error) {
        console.error("Delete error:", error);
        alert("Could not delete the post. Please try again.");
    }

});

card.appendChild(deleteButton);

postsContainer.appendChild(card);

    }

}

postForm.addEventListener("submit", async function(event) {

    event.preventDefault();


    const platform = platformInput.value;

    const date = dateInput.value;

    const caption = captionInput.value.trim();

    const status = statusInput.value;


    if (!platform || !date || !caption) {

        alert("Please fill in all required fields.");

        return;

    }


    const newPost = {

        id: Date.now(),

        platform: platform,

        date: date,

        caption: caption,

        status: status,

        mediaId: null

    };


    try {
        if (selectedMedia) {

            await saveMedia(newPost.id, selectedMedia);

            newPost.mediaId = newPost.id;

        }

        posts.push(newPost);

        savePosts();

        const postDate = new Date(date + "T00:00:00");

        const selectedWeek = getStartOfWeek(postDate);

        calendarStart = selectedWeek;

        selectedDate = postDate;



        renderCalendar();

        await displayPosts();




        postForm.reset();

        clearSelectedMedia();

        alert("Your post has been saved!");

    } catch (error) {

        console.error("Saving error:", error);

        alert("Could not save your post. Please try again.");

    }

});


filterPlatform.addEventListener("change", function() {

    displayPosts();

});

dateInput.value = formatDate(selectedDate);

renderCalendar();

displayPosts();