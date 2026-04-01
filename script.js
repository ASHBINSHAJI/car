document.addEventListener("DOMContentLoaded", () => {
    // --- Engine Reveal X-Ray Sequence --- //
    const triggerBtn = document.getElementById("trigger-reveal");
    const maskLayer = document.getElementById("car-mask-layer");

    if (triggerBtn && maskLayer) {
        triggerBtn.addEventListener("click", () => {
            // Prevent multiple triggers
            if (maskLayer.classList.contains("is-revealing")) return;

            // Start the 7.5s dissolving mask sequence
            maskLayer.classList.add("is-revealing");
            
            // Update button state to reflect the mechanical process
            triggerBtn.textContent = "Disassembling panels...";
            triggerBtn.style.opacity = "0.7";
            triggerBtn.style.pointerEvents = "none";
            
            // Once finished, update the button to show completion
            setTimeout(() => {
                triggerBtn.textContent = "Disassembly Complete";
            }, 7500);
        });
    }

    // --- Engine Section Flip Card — Auto Flip --- //
    const flipCard = document.getElementById("xray-flip-card");
    if (flipCard) {
        // Click pauses the auto animation and toggles the face manually
        flipCard.addEventListener("click", () => {
            if (!flipCard.classList.contains("flip-paused")) {
                // Pause the animation and lock on current face
                // Detect which face is currently showing (0-180 = front, 180-360 = back)
                const style = window.getComputedStyle(flipCard.querySelector(".xray-flip-inner"));
                // Add paused class, default to front
                flipCard.classList.add("flip-paused");
                flipCard.classList.toggle("is-flipped");
            } else {
                // Toggle face when already paused
                flipCard.classList.toggle("is-flipped");
            }
        });

        // Double-click resumes auto animation
        flipCard.addEventListener("dblclick", () => {
            flipCard.classList.remove("flip-paused");
            flipCard.classList.remove("is-flipped");
        });
    }

});
