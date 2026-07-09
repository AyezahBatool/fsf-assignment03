function searchSeason(){
let season = prompt("which season do you like the most?");
if(season === null){return;
}
season = season.toLowerCase().trim();
document.getElementById("summer").style.display = "none";
document.getElementById("winter").style.display = "none";
document.getElementById("autumn").style.display = "none";
document.getElementById("spring").style.display = "none";


if(season === "summer"){
    document.getElementById("summer").style.display = "flex";
}

else if(season === "winter"){
    document.getElementById("winter").style.display = "flex";
}

else if(season === "autumn"){
    document.getElementById("autumn").style.display = "flex";
}

else if(season === "spring"){
    document.getElementById("spring").style.display = "flex";
}

else{
    alert("Please enter only: Summer, Winter, Autumn or Spring.");
} setTimeout(searchSeason, 10000);
}
searchSeason();
