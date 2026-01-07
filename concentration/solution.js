//@author Suzy Xu
"use strict";

//global variables of whether a click is the first or second, the id of the first clicked tile, number of attempts,  and number of matches
let click1 = 1;
let idOf1 = '';
let numberOfTries = 0;
let numberOfMatches = 0;

//attached processClick function on each image in the grid
$('img').each(function(index, element){
    $(element).click(function(){
        processClick('cell' + (index+1));
    })
})

//shows the number of tries, matches, and the new game button
$('#tries').text(numberOfTries);
$('#matches').text(numberOfTries);
$('#startNewGameButton').click(startNewGame);

//shuffles the images in the grid
shuffleImages();

/**
 * This function shows the image of the given id.
 * @param {String} - name of the id of the wanted image
 */
function showImage(nameOfID){
    $('#' + nameOfID).attr('src', getImage(nameOfID));
}

/**
 * This function hides the image of the given id.
 * @param {String} - name of the id of the wanted image
 */
function hideImage(id){
    $("#" + id).attr('src', 'blank.jpg');
}

/**
 * This function utilizes the other functions to determine if it is a first or second click, whether the two
 * images match each other, shows the number of attempts and successes, updates said values, and shows when you
 * found all the images.
 * @param {String} - name of the id 
 */
function processClick(id){
    if (click1 == 1){
        showImage(id);
        idOf1 = id;
        click1++;
    }
    else if (click1 == 2){
        showImage(id);
        if (getImage(idOf1) == getImage(id)){
            setTimeout(function() {alert('Matched!')}, 1500);
            numberOfMatches++;
            numberOfTries++;
            $('#matches').text(numberOfMatches);
            $('#tries').text(numberOfTries);
        }
        else{
            setTimeout(function() { hideImage(id); hideImage(idOf1)}, 1000);
            numberOfTries++;
            $('#tries').text(numberOfTries);
        }
        click1--;
    }
    if (numberOfMatches == 8){
        setTimeout(function() {alert('Congradulations! You matched all tiles!')}, 1000);
    }
}

/**
 * This function utilizes the other functions to start a new game of concentration.
 */
function startNewGame(){
    shuffleImages();
    click1 = 1;
    idOf1 = '';
    numberOfTries = 0;
    numberOfMatches = 0;
    $('#matches').text(numberOfMatches);
    $('#tries').text(numberOfTries);

    $('img').each(function(index, element){
        hideImage('cell' + (index+1))
    })
}

