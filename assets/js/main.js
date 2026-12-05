/* MAHI RAJPUT – Customer Service Point */

(function ($) {
  "use strict";

  const WHATSAPP_URL = "https://wa.me/919501809591";

  const services = [
    { title: "Aadhaar Card Services", desc: "Assistance with Aadhaar-related updates and enrolment support as available.", icon: "bi-person-vcard", color: "navy" },
    { title: "PAN Card Services", desc: "Help with PAN applications and related documentation guidance.", icon: "bi-card-heading", color: "orange" },
    { title: "Banking Services", desc: "Support for common banking facilitation and account-related assistance.", icon: "bi-bank", color: "green" },
    { title: "Money Transfer", desc: "Convenient money transfer facilitation through available channels.", icon: "bi-arrow-left-right", color: "navy" },
    { title: "Cash Withdrawal", desc: "AEPS / banking-assisted cash withdrawal support where available.", icon: "bi-cash-stack", color: "green" },
    { title: "Account Opening Assistance", desc: "Guidance for opening savings and related bank accounts.", icon: "bi-journal-plus", color: "orange" },
    { title: "Government Schemes", desc: "Information and application help for applicable government schemes.", icon: "bi-building", color: "navy" },
    { title: "Punjab e-Sewa Services", desc: "Assistance with Punjab e-Sewa and related state digital services.", icon: "bi-laptop", color: "green" },
    { title: "Online Form Filling", desc: "Accurate online form filling for certificates and applications.", icon: "bi-ui-checks", color: "orange" },
    { title: "Insurance Services", desc: "Support for exploring and applying for available insurance options.", icon: "bi-shield-check", color: "navy" },
    { title: "Loan Application Assistance", desc: "Help preparing and submitting loan enquiry applications.", icon: "bi-cash-coin", color: "green" },
    { title: "Driving Licence Services", desc: "Assistance with driving licence related online applications.", icon: "bi-truck", color: "orange" },
    { title: "Passport Application Assistance", desc: "Guidance for passport application documentation and filing.", icon: "bi-globe2", color: "navy" },
    { title: "Railway Ticket Booking", desc: "Convenient railway ticket booking assistance for your travel.", icon: "bi-train-front", color: "green" },
    { title: "Bus Ticket Booking", desc: "Help booking bus tickets for local and outstation travel.", icon: "bi-bus-front", color: "orange" },
    { title: "Electricity Bill Payment", desc: "Quick electricity bill payment facilitation.", icon: "bi-lightning-charge", color: "navy" },
    { title: "Mobile Recharge", desc: "Fast prepaid mobile recharge for major networks.", icon: "bi-phone", color: "green" },
    { title: "Other Digital Services", desc: "Additional digital and online service support as per requirement.", icon: "bi-grid", color: "orange" }
  ];

  function renderServices() {
    const $grid = $("#servicesGrid");
    if (!$grid.length) return;

    const limit = parseInt($grid.data("limit"), 10);
    const list = limit ? services.slice(0, limit) : services;

    const html = list.map(function (s) {
      const msg = encodeURIComponent(
        "Hello, I want to enquire about: " + s.title + " at Customer Service Point (Mahi Rajput)."
      );
      return (
        '<div class="col-sm-6 col-lg-4 col-xl-3">' +
          '<article class="service-card">' +
            '<div class="service-icon ' + s.color + '"><i class="bi ' + s.icon + '"></i></div>' +
            "<h3>" + s.title + "</h3>" +
            "<p>" + s.desc + "</p>" +
            '<a class="btn btn-enquiry" href="' + WHATSAPP_URL + "?text=" + msg + '" target="_blank" rel="noopener noreferrer">Enquiry</a>' +
          "</article>" +
        "</div>"
      );
    }).join("");

    $grid.html(html);
  }

  function initLightbox() {
    const $lb = $("#lightbox");
    if (!$lb.length) return;

    const $img = $("#lightboxImg");
    const $cap = $("#lightboxCaption");

    $("[data-lightbox]").on("click", function (e) {
      e.preventDefault();
      $img.attr("src", $(this).attr("href"));
      $img.attr("alt", $(this).data("caption") || "Gallery image");
      $cap.text($(this).data("caption") || "");
      $lb.prop("hidden", false);
      $("body").css("overflow", "hidden");
    });

    function closeLb() {
      $lb.prop("hidden", true);
      $img.attr("src", "");
      $("body").css("overflow", "");
    }

    $("#lightboxClose").on("click", closeLb);
    $lb.on("click", function (e) {
      if (e.target === this) closeLb();
    });
    $(document).on("keydown", function (e) {
      if (e.key === "Escape" && !$lb.prop("hidden")) closeLb();
    });
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }

      const name = $("#name").val().trim();
      const phone = $("#phone").val().trim();
      const service = $("#service").val() || "General Enquiry";
      const message = $("#message").val().trim();

      const text = encodeURIComponent(
        "Hello Customer Service Point (Mahi Rajput),\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Service: " + service + "\n" +
        "Message: " + message
      );

      $("#formSuccess").removeClass("d-none");
      window.open(WHATSAPP_URL + "?text=" + text, "_blank", "noopener,noreferrer");

      setTimeout(function () {
        form.reset();
        form.classList.remove("was-validated");
        $("#formSuccess").addClass("d-none");
      }, 2500);
    });
  }

  function initYear() {
    $("#year").text(new Date().getFullYear());
  }

  $(function () {
    renderServices();
    initLightbox();
    initContactForm();
    initYear();
  });
})(jQuery);
