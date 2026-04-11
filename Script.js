let count = 0;

function addToCart(){
count++;
document.getElementById("count").innerText = count;
}

function scrollToShop(){
document.getElementById("shop").scrollIntoView({
behavior:"smooth"
});
}
