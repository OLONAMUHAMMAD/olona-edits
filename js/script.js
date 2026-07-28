window.onload = function () {

    // Typing Text
    const roles = [
        "Professional Video Editor",
        "Motion Graphics Designer",
        "Content Creator",
        "AI Video Creator"
    ];

    let index = 0;

    const role = document.getElementById("role");

    setInterval(() => {

        index++;

        if(index >= roles.length){
            index = 0;
        }

        role.textContent = roles[index];

    },2000);

    // Mobile Menu

    const menu = document.getElementById("menu-toggle");
    const nav = document.getElementById("navbar");

    menu.onclick = function(){

        nav.classList.toggle("active");

    };

};