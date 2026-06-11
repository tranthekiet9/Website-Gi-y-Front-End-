function addReview() {
    const username = document.getElementById('username').value;
    const content = document.getElementById('reviewContent').value;
    const rating = document.querySelector('input[name="rating"]:checked') ? document.querySelector('input[name="rating"]:checked').value : 0;
    const timestamp = new Date().toLocaleString();

    if (username && content && rating) {
        const reviewContainer = document.getElementById('reviewsContainer');

        const reviewItem = document.createElement('div');
        reviewItem.classList.add('review-item');

        const reviewMeta = document.createElement('div');
        reviewMeta.classList.add('review-meta');
        reviewMeta.innerHTML = `<strong>${username}</strong> - ${timestamp}`;

        const reviewContent = document.createElement('div');
        reviewContent.classList.add('review-content');
        reviewContent.innerText = content;

        const reviewRating = document.createElement('div');
        reviewRating.classList.add('review-rating');
        reviewRating.innerHTML = 'Đánh giá: ' + '★'.repeat(rating) + '☆'.repeat(5 - rating);

        const editButton = document.createElement('button');
        editButton.classList.add('edit-button');
        editButton.innerText = 'Chỉnh sửa';
        editButton.onclick = function() {
            editReview(reviewItem, reviewContent, reviewRating);
        };

        reviewItem.appendChild(reviewMeta);
        reviewItem.appendChild(reviewRating);
        reviewItem.appendChild(reviewContent);
        reviewItem.appendChild(editButton);

        reviewContainer.appendChild(reviewItem);

        // Clear form
        document.getElementById('reviewForm').reset();
    }
}

function editReview(reviewItem, reviewContent, reviewRating) {
    const currentContent = reviewContent.innerText;
    const currentRating = reviewRating.innerText.match(/★/g).length;
    reviewContent.innerHTML = `<textarea>${currentContent}</textarea>`;

    const starRating = document.createElement('div');
    starRating.classList.add('star-rating');
    starRating.innerHTML = `
        <input type="radio" id="editStar5" name="editRating" value="5" ${currentRating == 5 ? 'checked' : ''}><label for="editStar5">&#9733;</label>
        <input type="radio" id="editStar4" name="editRating" value="4" ${currentRating == 4 ? 'checked' : ''}><label for="editStar4">&#9733;</label>
        <input type="radio" id="editStar3" name="editRating" value="3" ${currentRating == 3 ? 'checked' : ''}><label for="editStar3">&#9733;</label>
        <input type="radio" id="editStar2" name="editRating" value="2" ${currentRating == 2 ? 'checked' : ''}><label for="editStar2">&#9733;</label>
        <input type="radio" id="editStar1" name="editRating" value="1" ${currentRating == 1 ? 'checked' : ''}><label for="editStar1">&#9733;</label>`;

        reviewItem.insertBefore(starRating, reviewContent);

    const saveButton = document.createElement('button');
    saveButton.classList.add('save-button');
    saveButton.innerText = 'Lưu';
    saveButton.onclick = function() {
        saveReview(reviewContent, reviewRating, starRating, saveButton);
    };

    reviewItem.appendChild(saveButton);
}

function saveReview(reviewContent, reviewRating, starRating, saveButton) {
    const newContent = reviewContent.querySelector('textarea').value;
    const newRating = starRating.querySelector('input[name="editRating"]:checked').value;
    reviewContent.innerText = newContent;
    reviewRating.innerHTML = 'Đánh giá: ' + '★'.repeat(newRating) + '☆'.repeat(5 - newRating);
    starRating.remove();
    saveButton.remove();
}