$(function () {
  // Mobile navigation menu
  $(".menu-toggle").on("click", function () {
    const menu = $(".nav-links");
    menu.toggleClass("open");
    $(this).attr("aria-expanded", menu.hasClass("open"));
  });

  // Update the copyright year automatically
  $("#year").text(new Date().getFullYear());

  // Print the bio-data page
  $("#printPage").on("click", function () {
    window.print();
  });
});
