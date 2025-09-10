$(document).ready(function () {
  // write your all code here

  console.log($);
  console.log("we are using jquery");
  //syntax
  //$('selector').action()

  //there are three main types of selectors in jquery
  //1. element selector
  //2. id selector
  //3. class selector

  //other types of selectors
  //4. universal selector
  $("*").click(function () {
    console.log("you clicked on universal selector");
  });
  //5. group selector
  $("p,h1,h2").click(function () {
    console.log("you clicked on group selector");
  });

  //6. attribute selector

  $("[href]").click(function () {
    console.log("you clicked on attribute selector");
  });

  $("p.class").click(function () {
    console.log("you clicked on attribute selector");
  });

  //7. pseudo selector
  $("p:first").click(function () {
    console.log("you clicked on pseudo selector");
  });

  //8. form selector
  $("form").click(function () {
    console.log("you clicked on form selector");
  });

  //1. element selector
  //$("p").click();
  $("p").click(function () {
    console.log("you clicked on p", this);
    // $(this).hide();
    $("#id").click(function () {
      console.log("you clicked on id");
    });
    $(".class").click(function () {
      console.log("you clicked on class");
    });
  });

  $("p").on(
    {
      click: function () {
        console.log("you clicked on p", this);
      },
    },
    {
      mouseleave: function () {
        console.log("you left p", this);
      },
    },
    {
      dblclick: function () {
        console.log("you entered p", this);
      },
    }
  );

  // $(".para").hide(3000, function () {
  //   console.log("you clicked on para class", this);
  // });

  // $(".para").show(2000, function () {
  //   console.log("you clicked on para class", this);
  // });

  // $("#btn").click(function () {
  //   //$(".para").toggle(2000);

  //   $(".para").fadeOut(2000);
  //   $(".para").fadeIn(2000);
  //   $(".para").fadeToggle(2000);
  //   $(".para").slideTo(2000);
  // });

  // $("#btn").click(function () {
  //   // $(".para").slideUp(2000);
  //   // $(".para").slideDown(2000);
  //   $(".para").slideToggle(2000, function () {
  //     console.log("you clicked on para class", this);
  //   });
  // });

  $("#btn").click(function () {
    $(".para").animate(
      {
        opacity: 0.5,
        height: "150px",
        width: "150px",
      },
      4000
    );
  });

  //$(".para").text('hello brother')

  // event in jquery
  //1. click event
  //2. mouseenter event
  //3. mouseleave event
  //4. keypress event
  //5. keydown event
  //6. keyup event
  //7. blur event
  //8. focus event
  //9. change event
  //10. submit event
  //11. dblclick event

  //mouse event
  //1. click event
  //11. dblclick event
  //2. mouseenter event
  //3. mouseleave event

  //keyboard event
  //1. keypress event
  //2. keydown event
  //3. keyup event

  //form event
  //1. blur event
  //2. focus event
  //3. change event
  //4. submit event

  //other/window event
  //1. load event
  //2. resize event
  //3. scroll event
  //4. unload event
});

//2. id selector
// $("#id").click(function () {
//   console.log("you clicked on id");
//   //$(this).hide();
// });

//3. class selector
// $(".class").click(function () {
//   console.log("you clicked on class");
//   //$(this).hide();
// });
