document.addEventListener("DOMContentLoaded", function () {
    var trigger = document.getElementById("how-it-works-btn");
    var overlay = document.getElementById("how-it-works-modal");
    var closeBtn = document.getElementById("how-it-works-close");
    var iframe = document.getElementById("how-it-works-iframe");

    if (!trigger || !overlay || !closeBtn || !iframe) return;

    function openModal(event) {
        event.preventDefault();
        iframe.src = iframe.dataset.src + "?autoplay=1";
        overlay.hidden = false;
    }

    function closeModal() {
        overlay.hidden = true;
        iframe.src = "about:blank";
    }

    trigger.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);

    overlay.addEventListener("click", function (event) {
        if (event.target === overlay) closeModal();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !overlay.hidden) closeModal();
    });
});
