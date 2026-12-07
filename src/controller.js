import {game, islandAt, canConnect, toggleBridge, checkWin} from "./engine.js";
import {render} from "./render.js";

export function handleCellClick(row,col){

    if(game.won) return; // board is locked after a win, until a new game

    const island = islandAt(row,col);
    if(!island) return;

    if(!game.selected){
        game.selected = island; //if nothing is selected, this is the first island click

    } else if(game.selected.id === island.id){
        // same island clicked - deselect
        game.selected = null;

    } else {
        // second island click - build bridge if allowed
        if(canConnect(game.selected,island)){
            toggleBridge(game.selected,island);
            if (checkWin()){
                game.won = true;
            }
        }
            

        game.selected = null;
    }

    render();
}