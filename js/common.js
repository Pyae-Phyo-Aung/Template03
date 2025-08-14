$(function () {
    $('.btn-gnavi').on('click', function () {
        var topVal = 0;
        if ($(this).hasClass('hb-open')) {
            topVal = -570;
            $(this).removeClass('hb-open');
        } else {
            $(this).addClass('hb-open');
        }

        $('.gnav').stop().animate({
            top: topVal
        }, 200);
    });
});
$(function () {
    $('.slick-slider').slick({
        variableWidth: true,
        dots: true,
        infinite: true,
        speed: 300,
        slidesToShow: 3,
        slidesToScroll: 3,
        responsive: [
            {
                breakpoint: 760,
                settings: {
                    variableWidth: true,
                    slidesToShow: 1,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 640,
                settings: {
                    variableWidth: true,
                    slidesToShow: 1,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            }
        ]
    });
});
//top page tap 
tabs = document.getElementsByClassName("tabs");
tablinks = document.getElementsByClassName("tablinks");

tabs[0].style.display = "block";
tablinks[0].className += " active";

function showTab(evt, tagName) {
    var i, tabs, tablinks;
    tabs = document.getElementsByClassName("tabs");

    tabs[0].style.display = "block";

    for (i = 0; i < tabs.length; i++) {
        tabs[i].style.display = "none";
    }

    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
    document.getElementById(tagName).style.display = "block";
    evt.currentTarget.className += " active";
}



