// to make it secute we need to create a closure

function attachEventListeners(){
    let count = 0;
document.getElementById('clickMe').addEventListener('click',function(){
    console.log("The button is clicked!!", ++ count); 
  })
};

attachEventListeners();