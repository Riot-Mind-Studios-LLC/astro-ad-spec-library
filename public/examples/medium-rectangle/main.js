/* Banner Info
------------------
Mercedes Benz F1 2026
Adrian Velazquez
Creative Developer
2026
------------------
For: Mercedes Benz
------------------ */

/*
Setup - size, preload assets
================================================= */
var machine = machine || {};
machine.main = function() {
  var width = 300,// change banner width
      height = 250,// change banner height
      images = [// preload image assets
        "bg_1.jpg",
      	"bg_2.jpg",
      	"logo.png",
        "cta_txt.png",
        "cta_txt_active.png"
      ];

  /* Create Elements
	=============================================================== */
  machine.preloadImages(images, function() {
    // banner container element
    var banner = machine.createElement({id: "banner", width: width, height: height, backgroundColor: "#000", overflow: "hidden", cursor: "pointer", boxSizing: "border-box", parent: document.body});
        // create banner elements in here
            var bg_container = machine.createElement({id:"bg_container", width: width, height: "100%", parent: banner});
                var bg_1 = machine.createElement({id:"bg_1", backgroundImage: "bg_1.jpg", retina: true, parent: bg_container});
                var bg_2 = machine.createElement({id:"bg_2", backgroundImage: "bg_2.jpg", retina: true, parent: bg_container});
            var logo = machine.createElement({id:"logo", backgroundImage: "logo.png", retina: true, parent: banner});
            var cta_box = machine.createElement({id:"cta_box", width: 82, height: 21, left: 111, top: 191, border: "1px solid #ffffff", backgroundColor: "transparent", overflow: "hidden", parent: banner});
                var cta_txt = machine.createElement({id:"cta_txt", backgroundImage: "cta_txt.png", retina: true, left: 0, top: 0, parent: cta_box});
                var cta_txt_active = machine.createElement({id:"cta_txt_active", backgroundImage: "cta_txt_active.png", retina: true, left: 0, top: 0, parent: cta_box});
            // hit, border, studio enabler exit element
            var hit = machine.createElement({id: "hit", width: width, height: height, border: "solid 1px #ccc", boxSizing: "border-box", parent: banner});
        // create banner elements in here

    // get bgs and banner individual dimenions
      var bg_1_width = bg_1.get("width");
      var bg_2_width = bg_2.get("width");
      var banner_width = width;

    /* Asset Adjustments - set attributes to elements for animation
	  =============================================================== */
    // set attributes to elements for animation
      TweenMax.set(cta_box, {opacity: 0, y: "+10"});
      TweenMax.set(cta_txt_active, {y: -cta_box.get("height")});

    // stack the bg images
      function stack_bgs(){
        // set the bg container based on total bg dimensions
          TweenMax.set(bg_container, {width: bg_stacked_width, overflow: "hidden"});
        // stack bgs using their stacked dimensions
          TweenMax.set(bg_1, {x: 0});// bg_1
          TweenMax.set(bg_2, {x: bg_1_width});// bg_2
      }
      
    // bg distance to travel calculations
      var move = {
        pan_dist_2: function(){
          var move_2 = -bg_1_width + -bg_2_width - (-banner_width);
          console.log("bg 2 moved:" + move_2 + " px");
          return move_2;
        }
      };

    /* Animations - individual timelines for aminations
	  =============================================================== */
    // bg panning animation
    var slide_in = function(dist){
      return new builderTimeLine()
        .to(bg_container, 1.75, {x: dist, ease: Power1.easeInOut});
    };

    // fade in animation
    var fade_in = function(obj){
      return new builderTimeLine()
        .to(obj, 0.5, {opacity: 1, y: 0, ease: Power2.easeInOut});
    };

    /* Main timeline - chain of animations
	  =============================================================== */
    main_tl = new builderTimeLine({onComplete: run_cta})
      // stack bgs
        .add(stack_bgs)
      // offset
        .chain(1.5)
        .add(slide_in(move.pan_dist_2))
        .chain(0)
        .add(fade_in(cta_box));

      // un-comment debug & scrubber for production
        // scrubber(main_tl);
        // console.log("==========================================");
        // console.log("MAIN TIMELINE: ");
        // console.log(main_tl);

    /* User Interactions - cta functionality
	  =============================================================== */
    // cta animation
    function run_cta(){
      // cta animation on over
      hit.addEventListener("mouseenter", function(){
        return new builderTimeLine()
          .to(cta_box, 0.5, {backgroundColor: "#fff", ease: Power3.easeInOut})
          .offset(0)
          .to(cta_txt, 0.5, {y: cta_box.get("height"), transformOrigin: "center center", ease: Power3.easeInOut})
          .offset(0)
          .to(cta_txt_active, 0.5, {y: 0, transformOrigin: "center center", ease: Power3.easeInOut});
      });
      // cta animation on out
      hit.addEventListener("mouseleave", function(){
        return new builderTimeLine()
          .to(cta_box, 0.5, {backgroundColor: "transparent", ease: Power3.easeInOut})
          .offset(0)
          .to(cta_txt_active, 0.5, {y: -cta_box.get("height"), transformOrigin: "center center", ease: Power3.easeInOut})
          .offset(0)
          .to(cta_txt, 0.5, {y: 0, transformOrigin: "center center", ease: Power3.easeInOut});
      });
    }

    /* Helper functions - utilities for banner
  	=============================================================== */
    // get total, stacked bg dimensions
    function bg_stacked_width(){
      return bg_1_width + bg_2_width;
    }

  }); // preloadImages()
}; // main()

/* DeBugger - uncomment for production
=============================================================== */
// var local_host = "http://localhost:8080",
//     local_file = "file://",
//     staging_server = "https://banners.merkleyandpartners.com/";

// if (window.location.origin == local_host || window.location.origin == local_file){
//     console.log("==========================================");
//     console.log("INCLUDES: ");
//     machine.include(["../deBug.min.js"]);
// }
