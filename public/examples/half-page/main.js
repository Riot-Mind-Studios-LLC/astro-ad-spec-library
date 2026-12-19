/* Banner Info
------------------
White Castle Phase 3 - Ever Crave
Adrian Velazquez
Creative Developer
2024
Email: adrian.velazquez@merkleyandpartners.com
------------------
For: White Castle
------------------ */

/*
Setup - size, preload assets
================================================= */
var machine = machine || {};
machine.main = function() {
  var width = 300,// change banner width
      height = 600,// change banner height
      images = [// preload image assets
        "bg.jpg", 
        "table_top.png", 
        "flare.png",  
        "arrow_1.png", 
        "arrow_2.png", 
        "windows.png", 
        "roof.png", 
        "flag.png", 
        "txt_1.png", 
        "txt_2.png", 
        "txt_3.png", 
        "txt_4.png", 
        "txt_disclaimer.png", 
        "cta.png", 
        "logo.png"
      ];

  /* Create Elements
	=============================================================== */
  machine.preloadImages(images, function() {
    // banner container element
    var banner = machine.createElement({id: "banner", width: width, height: height, backgroundColor: "#000", overflow: "hidden", cursor: "pointer", boxSizing: "border-box", parent: document.body});
        // create banner elements in here
            var bg = machine.createElement({id:"bg", backgroundImage: "bg.jpg", retina: false, parent: banner});
            var txt_disclaimer = machine.createElement({id:"txt_disclaimer", backgroundImage: "txt_disclaimer.png", retina: true, parent: banner});
            var txt_4 = machine.createElement({id:"txt_4", backgroundImage: "txt_4.png", retina: true, parent: banner});
            var txt_3 = machine.createElement({id:"txt_3", backgroundImage: "txt_3.png", retina: false, parent: banner});
            var txt_2 = machine.createElement({id:"txt_2", backgroundImage: "txt_2.png", retina: false, parent: banner});
            var txt_1 = machine.createElement({id:"txt_1", backgroundImage: "txt_1.png", retina: false, parent: banner});
            var logo = machine.createElement({id:"logo", backgroundImage: "logo.png", left: 91, top: 142, retina: false, parent: banner});
            var table_top = machine.createElement({id:"table_top", backgroundImage: "table_top.png", retina: false, parent: banner});
            var roof_container = machine.createElement({id: "roof_container", left: 0, top: 230, overflow: "hidden", parent: banner});
                var roof = machine.createElement({id:"roof", backgroundImage: "roof.png", retina: false, parent: roof_container});
            var flag_container = machine.createElement({id: "flag_container", left: 150, top: 82, overflow: "hidden", parent: banner});
                var flag = machine.createElement({id:"flag", backgroundImage: "flag.png", retina: false, parent: flag_container});
            var windows_container = machine.createElement({id: "windows_container", left: 20, top: 346, overflow: "hidden", parent: banner});
                var windows = machine.createElement({id:"windows", backgroundImage: "windows.png", retina: false, parent: windows_container});
            var flare_1 = machine.createElement({id:"flare_1", backgroundImage: "flare.png", left: 139, top: 489, retina: false, parent: banner});
            var flare_2 = machine.createElement({id:"flare_2", backgroundImage: "flare.png", left: 183, top: 207, retina: false, parent: banner});
            var arrow_1 = machine.createElement({id:"arrow_1", backgroundImage: "arrow_1.png", left: 217, top: 204, retina: false, parent: banner});
            var arrow_2 = machine.createElement({id:"arrow_2", backgroundImage: "arrow_2.png", left: 211, top: 471, retina: false, parent: banner});
            var cta = machine.createElement({id:"cta", backgroundImage: "cta.png", left: 17, top: 477, retina: true, parent: banner});
            // hit, border, studio enabler exit element
            var hit = machine.createElement({id: "hit", width: width, height: height, border: "solid 1px #ccc", boxSizing: "border-box", parent: banner});
        // create banner elements in here
    /* Asset Adjustments - set attributes to elements for animation
	  =============================================================== */
    // set attributes to elements for animation
      TweenMax.set([txt_1, txt_2, txt_3, txt_4, txt_disclaimer, cta], {scale: 1.15, y: -5, opacity: 0});
      TweenMax.set(logo, {y: 125, scale: 0.5});
      TweenMax.set([flare_1, flare_2, arrow_1, arrow_2], {opacity: 0});
      TweenMax.set(flare_2, {rotation: 180});
      TweenMax.set(windows_container, {width: windows.get("width"), height: windows.get("height")});
      TweenMax.set(windows, {y: -windows_container.get("height")});
      TweenMax.set(flag_container, {width: flag.get("width"), height: flag.get("height")});
      TweenMax.set(flag, {y: flag_container.get("height")});
      TweenMax.set(roof_container, {width: roof.get("width"), height: roof.get("height")});
      TweenMax.set(roof, {y: roof_container.get("height")});
      
    /* Animations - individual timelines for aminations
	  =============================================================== */
    // object in animation
    var obj_in = function(obj){
      return new builderTimeLine()
        .to(obj, 0.75, {x: 0, y: 0, opacity: 1, scale: 1, ease: Power2.easeInOut});
    };
    // object out animation
    var obj_out = function(obj){
      return new builderTimeLine()
        .to(obj, 0.75, {y: -50, opacity: 0, scale: 0, ease: Power2.easeInOut});
    };
    // zoom 1 animation
    var zoom_1 = function(obj_1, obj_2){
      return new builderTimeLine()
        .to(obj_1, 0.75, {x: -37, y: -31, scale: 1.1, ease: Power2.easeInOut})// bg
        .offset(0)
        .to(obj_2, 0.75, {x: 22, y: -17, scale: 1.35, ease: Power2.easeInOut});// table top
    };
    // flash animation
    var flash = function(obj){
      return new builderTimeLine({repeat: 3, yoyo: true})
        .to(obj, 0.15, {opacity: 0, scale: 1.05, y: +5, rotationY: 45, ease: Power2.easeInOut});
    };
    // fade out animation
    var fade_out = function(obj){
      return new builderTimeLine()
        .to(obj, 0.75, {opacity: 0,ease: Power2.easeInOut});
    };
    // zoom 2 animation
    var zoom_2 = function(obj_1, obj_2, obj_3, obj_4){
      return new builderTimeLine()
        .to(obj_1, 0.75, {x: -179, y: -200, scale: 2, ease: Power2.easeInOut})// bg
        .offset(0)
        .to(obj_2, 0.75, {x: -62, y: -177, scale: 2.2, ease: Power2.easeInOut})// table top
        .offset(0)
        .to(obj_3, 0.75, {x: -112, y: -182, scale: 1.65, ease: Power2.easeInOut})// roof container
        .offset(0)
        .to(obj_4, 0.75, {x: -146, y: -104, scale: 1.7, ease: Power2.easeInOut});// windows container 
    };

    /* Main timeline - chain of animations
	  =============================================================== */
    main_tl = new builderTimeLine({onComplete: run_cta})
      // offset
        .offset(0)
      // frame 1
        .add(obj_in(logo))
        .chain(0.75)
        .add(obj_out(logo))
        .offset(0.5)
        .add(zoom_1(bg, table_top))
        .offset(0.5)
        .add(obj_in(windows))
        .offset(0)
        .add(obj_in(roof))
        .offset(0.5)
        .add(obj_in(txt_1))
        .offset(0.5)
        .add(obj_in(flare_1))
        .chain(0)
        .add(flash(flare_1))
        .chain(0.75)
        .add(obj_out(txt_1))
        .offset(0)
        .add(fade_out(flare_1))
        .offset(0.5)
       // frame 2 
        .add(obj_in(txt_2))
        .chain(0.75)
        .add(obj_out(txt_2))
        .offset(0.5)
      // frame 3
        .add(obj_in(txt_3))
        .offset(0.5)
        .add(obj_in(arrow_1))
        .chain(0)
        .add(flash(arrow_1))
        .chain(0.75)
        .add(obj_out(txt_3))
        .offset(0)
        .add(fade_out(arrow_1))
        .offset(0.5)
       // frame 4 
        .add(obj_in(txt_4))
        .offset(0.5)
        .add(obj_in(flare_2))
        .chain(0)
        .add(flash(flare_2))
        .chain(0.75)
        .add(obj_out(txt_4))
        .offset(0)
        .add(fade_out(flare_2))
        .offset(0.5)
      // frame 5
        .add(zoom_2(bg, table_top, roof_container, windows_container))
        .offset(0.5)
        .add(obj_in(flag))
        .offset(0.25)
        .add(obj_in([cta, txt_disclaimer]))
        .offset(0.5)
        .add(obj_in(arrow_2));

      // un-comment debug & scrubber for production
        // scrubber(main_tl);
        // console.log("==========================================");
        // console.log("MAIN TIMELINE: ");
        // console.log(main_tl);

    /* User Interactions - cta functionality
	  =============================================================== */
    // cta animation
    function run_cta(){
      hit.addEventListener("mouseenter", function(){
        return new builderTimeLine({repeat: 1, yoyo: true})
          .to(cta, 0.5, {scale: 1.05, ease: Power3.easeInOut})
          .offset(0)
          .to(arrow_2, 0.15, {scale: 1.05, rotation: -9, ease: Power2.easeInOut});
      });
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
