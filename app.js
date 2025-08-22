document.addEventListener('DOMContentLoaded',()=>{
    reviewsChange();
    mouseHandler();
})


async function reviewsChange(){
    const res = await fetch("reviews.json");
    const reviews = await res.json();
    
    const reviewsConatiner = document.querySelector(".reviews-conatiner");
    const nextbtn = document.getElementById("next-btn");
    const prevbtn = document.getElementById("prev-btn");

    // console.log(reviews.length);
    
    const getuser = reviews.map((userData)=>{
        // console.log(userData);
        // console.log(userData.content);
        // console.log(userData.stars);
        return createReview(userData);
    });

    // console.log(getuser[0]);
    


    let curruser = 0;
    reviewsConatiner.appendChild(getuser[curruser]);

    nextbtn.addEventListener("click",()=>{


        if(curruser >= 6){
            reviewsConatiner.removeChild(getuser[curruser]);
            curruser = 0;
            reviewsConatiner.appendChild(getuser[curruser]);

        }else{
            reviewsConatiner.removeChild(getuser[curruser]);
            curruser++;
            reviewsConatiner.appendChild(getuser[curruser]);
        }

        console.log(curruser);
        
        
    });

    prevbtn.addEventListener("click",()=>{
        if(curruser <= 0 ){
            reviewsConatiner.removeChild(getuser[curruser]);
            curruser = 6;
            reviewsConatiner.appendChild(getuser[curruser]);
            
        }else{
            reviewsConatiner.removeChild(getuser[curruser]);
            curruser--;
            reviewsConatiner.appendChild(getuser[curruser]);
        }

        console.log(curruser);

    });
    
}


function createReview(review){

    const reviewBio = document.createElement("div");
    reviewBio.classList.add("reviews-bio");

    const starContainer = document.createElement("div");
    starContainer.classList.add("review-stars-container")

    for(let i=1; i <= 5; i++){

        const imgtag = document.createElement("img");
        imgtag.classList.add("star-icon");
        imgtag.setAttribute("src","assets/star.svg");
        imgtag.setAttribute("alt","stars");

        if(i > review.stars){
            imgtag.classList.add("faded");
        }
    
        starContainer.appendChild(imgtag);
    }

    const reviewer = document.createElement("div");
    reviewer.classList.add("reviewer");

    const reviewerReview = document.createElement("p");
    reviewerReview.textContent = review.content ;
    const reviewerName = document.createElement("strong");
    reviewerName.textContent = "- "+ review.name;
    
    reviewer.appendChild(reviewerReview);
    reviewer.appendChild(reviewerName);

    reviewBio.appendChild(starContainer);
    reviewBio.appendChild(reviewer);

    // console.log(reviewBio);
        
    return reviewBio;
}


function mouseHandler(){

    const imgcontainer = document.getElementById("main-img-container");
    const orderbtn = document.getElementById("order-btn-container");
    const getimg = document.getElementById('img-container');
    const mohingaimg = document.getElementById("mohingaid");
    const mask = document.getElementById("mask");

    imgcontainer.addEventListener("mousemove",(e)=>{
        // console.log(e.target.id);
        
        // const maskshape = mask.getBoundingClientRect();
        const imgcontainershape = imgcontainer.getBoundingClientRect();

        const x = (imgcontainershape.right - e.clientX - imgcontainershape.width / 3 ) * -1;
        const y = e.clientY - imgcontainershape.top - imgcontainershape.height / 3 ;

        // console.log(document.elementFromPoint(e.clientX,e.clientY))

        orderbtn.style.pointerEvents = "none";
        const isHovering = document.elementFromPoint(e.clientX,e.clientY) === mask;
        console.log(isHovering);
        orderbtn.style.pointerEvents = "all";
        

        if(isHovering){
            orderbtn.classList.add("hovering");
            orderbtn.style.transform = `translate(${x}px , ${y}px)`;
        }else{
            orderbtn.classList.remove("hovering");
            orderbtn.style.transform = "";
        }

    });

}