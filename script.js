
const form = document.querySelector("#readiness-form");
const result = document.querySelector("#readiness-result");

if (form && result) {

    const submitButton = form.querySelector('[type="submit"]');

    submitButton.disabled = false;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const completed = form.querySelectorAll(
            'input[name="preparation"]:checked'
        );

        const score = completed.length;

        let message;

        if (score === 5) {
            message =
                "You have addressed all five preparation areas. " +
                "Continue reviewing your plans and testing your setup.";
        } else if (score >= 3) {
            message =
                "You are making progress. Review your remaining " +
                "preparation areas before committing to full-time travel.";
        } else {
            message =
                "You may benefit from additional research and planning " +
                "before transitioning to van life.";
        }

        result.innerHTML = `
            <h3>Your Readiness Check</h3>
            <p><strong>${score} of 5 preparation areas completed.</strong></p>
            <p>${message}</p>
            <p>Explore our articles for additional guidance:</p>
            <ul>
                <li><a href="finances.html">Financial preparation</a></li>
                <li><a href="living.html">Everyday living</a></li>
                <li><a href="remote-work.html">Remote work</a></li>
            </ul>
        `;

    });

    form.addEventListener("reset", function () {

        result.textContent = "";

    });

    form.addEventListener("input", function () {

        result.textContent = "";

    });

}
