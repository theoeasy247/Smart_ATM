// Smart ATM — small UI helpers. Pages work fine without this file.
document.addEventListener("DOMContentLoaded", function () {

    // Keep PIN fields to digits only
    document.querySelectorAll(".pin-input").forEach(function (input) {
        input.addEventListener("input", function () {
            input.value = input.value.replace(/\D/g, "").slice(0, 4);
        });
    });

    // Show / hide PIN
    document.querySelectorAll(".toggle-visibility").forEach(function (button) {
        button.addEventListener("click", function () {
            var input = document.getElementById(button.dataset.target);
            if (!input) return;
            var hidden = input.type === "password";
            input.type = hidden ? "text" : "password";
            button.textContent = hidden ? "Hide" : "Show";
            button.setAttribute("aria-label", hidden ? "Hide PIN" : "Show PIN");
        });
    });

    // Live "PINs match" hint on the register page
    var pin = document.getElementById("pin");
    var confirmPin = document.getElementById("confirm_pin");
    var hint = document.getElementById("pin-match-hint");
    if (pin && confirmPin && hint) {
        var check = function () {
            hint.classList.remove("ok", "bad");
            if (!confirmPin.value) {
                hint.textContent = "";
            } else if (pin.value === confirmPin.value && pin.value.length === 4) {
                hint.textContent = "PINs match";
                hint.classList.add("ok");
            } else {
                hint.textContent = "PINs don't match yet";
                hint.classList.add("bad");
            }
        };
        pin.addEventListener("input", check);
        confirmPin.addEventListener("input", check);
    }

    // Quick amount chips on the dashboard
    document.querySelectorAll(".quick-amounts").forEach(function (group) {
        var target = document.getElementById(group.dataset.target);
        if (!target) return;
        group.querySelectorAll("button[data-amount]").forEach(function (chip) {
            chip.addEventListener("click", function () {
                target.value = chip.dataset.amount;
                target.focus();
            });
        });
    });

    // Fade out success messages on the dashboard (keep the new Account ID visible on register)
    document.querySelectorAll(".app-page .alert-success").forEach(function (alert) {
        setTimeout(function () {
            alert.style.opacity = "0";
            setTimeout(function () { alert.remove(); }, 400);
        }, 5000);
    });
});
