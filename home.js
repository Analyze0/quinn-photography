let img = Math.floor(Math.random() * 10) + 1;
document.getElementById("img").src = "/home-imgs/" + img + ".jpg";

description(img);

function description(e) {
    let desc;
    const descriptions = {
        1: "NS Savannah",
        2: "NS Savannah",
        3: "Schuylkill Generating Station",
        4: "Schuylkill Generating Station",
        5: "Schuylkill Generating Station",
        6: "Schuylkill Generating Station",
        7: "Schuylkill Generating Station",
        8: "Eastern State Penitentiary",
        9: "Eastern State Penitentiary",
        10: "Bethlehem Steel",
        11: "Making Time 2026"
    };

    desc = descriptions[e] ?? desc;
    document.getElementById('imgDescription').innerHTML = desc;
};