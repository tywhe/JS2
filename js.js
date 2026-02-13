function showFilter(){
    document.getElementById("newContent").style.display = 'none';
    document.getElementById('filterContent').style.display = 'block';


}
function showAddNew(){
    document.getElementById("filterContent").style.display = 'none';
    document.getElementById('newContent').style.display = 'block';

}

function addNewArticle(){
    const title = document.getElementById('inputHeader').value;
    const text = document.getElementById('inputArticle').value;

    let articleType = '';
    let markerText = '';

    if(document.getElementById('opinionRadio').checked){
        articleType = 'opinion';
        markerText = 'Opinion'
    }
    else if(document.getElementById('recipeRadio').checked){
        articleType = 'recipe';
        markerText = 'Recipe';
    }
   else if(document.getElementById('lifeRadio').checked){
        articleType = 'update';
        markerText = 'Update';
    }

    const articleAmount = document.querySelectorAll('#articleList article').entries
    const nextId = articleAmount.length + 1;
    const newArticle = document.createElement('article');
    newArticle.className = articleType;
    newArticle.id = 'a' + nextId;
   
    const marker = document.createElement('span');
    marker.className = 'marker';
    marker.textContent = markerText;

    const heading = document.createElement('h2');
    heading.textContent = title;
    
   
    const textPara = document.createElement('p');
    textPara.textContent = text;

    newArticle.appendChild(marker);
    newArticle.appendChild(heading);
    newArticle.appendChild(textPara);
    document.getElementById('articleList').appendChild(newArticle);

}

function filterArticles(){
    const showOpinion = document.getElementById('opinionCheckbox').checked;
    const showRecipe = document.getElementById('recipeCheckbox').checked;
    const showUpdate = document.getElementById('updateCheckbox').checked;

    const articles = document.querySelectorAll('#articleList article');
    for(let i = 0; i < articles.length; i++){
        if(articles[i].classList.contains('opinion')){
            articles[i].style.display = showOpinion ? 'block' : 'none';
        }
        if(articles[i].classList.contains('recipe')){
            articles[i].style.display = showRecipe ? 'block' : 'none';
        }
        if(articles[i].classList.contains('update')){
            articles[i].style.display = showUpdate ? 'block' : 'none';
        }
    }


}

