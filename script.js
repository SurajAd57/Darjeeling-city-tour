// Smooth scroll offset for sticky navbar
$(document).on('click', 'a[href^="#"]', function (e) {
  var target = $(this.getAttribute('href'));
  if (target.length) {
    e.preventDefault();
    var offset = 70;
    $('html, body').stop().animate({
      scrollTop: target.offset().top - offset
    }, 600);
  }
});

// Attraction image viewer
$('.view-img').on('click', function () {
  var url = $(this).data('img');
  $('#modalImg').attr('src', url);
  var modal = new bootstrap.Modal(document.getElementById('imgModal'));
  modal.show();
});

// Contact form validation (demo)
$('#contactForm').on('submit', function (e) {
  e.preventDefault();
  var name = $('#name').val().trim();
  var email = $('#email').val().trim();
  var msg = $('#msg').val().trim();
  if (!name || !email || !msg) {
    alert('Please fill all fields.');
    return;
  }
  $(this).find('button[type="submit"]').prop('disabled', true).text('Sending...');
  setTimeout(() => {
    alert('Thanks ' + name + '! Your request has been sent (demo).');
    $('#contactForm')[0].reset();
    $('#contactForm').find('button[type="submit"]').prop('disabled', false).text('Send Request');
  }, 900);
});

// Navbar opacity on scroll
$(window).on('scroll', function () {
  if ($(this).scrollTop() > 20) {
    $('.navbar').css('opacity', '0.98');
  } else {
    $('.navbar').css('opacity', '1');
  }
});
