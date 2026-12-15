// Classic design: the product slider (Slick, loaded just before this file). Was an inline
// <script> in base.html; a file now, for the Content-Security-Policy.
$(document).ready(function () {
  $(".slider").slick({
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: true,
    dots: true,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1400, settings: { slidesToShow: 3, slidesToScroll: 1, infinite: true, dots: true, arrows: true, scrollbars: true } },
      { breakpoint: 600, settings: { slidesToShow: 2, slidesToScroll: 1, arrows: true, dots: true, scrollbars: true } },
      { breakpoint: 480, settings: { slidesToShow: 1, slidesToScroll: 1, arrows: true, dots: true, scrollbars: true } },
    ],
  });
});
