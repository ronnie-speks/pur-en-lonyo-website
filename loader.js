
(function () {
    const loaderKey = "pelWelcomeShown";

    // Do not show again during this browsing session
    if (sessionStorage.getItem(loaderKey)) {
        return;
    }

    // Mark the welcome animation as shown
    sessionStorage.setItem(loaderKey, "true");

    const loader = document.createElement("div");
    loader.id = "pel-loader";

    loader.innerHTML = `
        <div class="pel-loader-content">
            <img src="images/logo.jpeg" alt="Pur En Lonyo Logo">
            <h2>Pur En Lonyo</h2>
            <p>Growing Together, Building Stronger Communities</p>
            <div class="pel-loader-line">
                <span></span>
            </div>
        </div>
    `;

    document.documentElement.appendChild(loader);

    const startTime = Date.now();

    function hideLoader() {
        const remainingTime = Math.max(
            0,
            3000 - (Date.now() - startTime)
        );

        setTimeout(() => {
            loader.classList.add("loader-hidden");

            setTimeout(() => {
                loader.remove();
            }, 400);

        }, remainingTime);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", hideLoader, {
            once: true
        });
    } else {
        hideLoader();
    }
})();
