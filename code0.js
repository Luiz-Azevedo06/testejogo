gdjs.Cena_32sem_32t_237tuloCode = {};
gdjs.Cena_32sem_32t_237tuloCode.localVariables = [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewButtonObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewButtonObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDfoxyObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDfoxyObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDvidaObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDvidaObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDbauObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDbauObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDUiscoreObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDUiscoreObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewSpriteObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewSpriteObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite3Objects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite3Objects2= [];


gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDtanjiroObjects1Objects = Hashtable.newFrom({"tanjiro": gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Cena_32sem_32t_237tuloCode.GDNewSpriteObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDtanjiroObjects1Objects = Hashtable.newFrom({"tanjiro": gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDfoxyObjects1Objects = Hashtable.newFrom({"foxy": gdjs.Cena_32sem_32t_237tuloCode.GDfoxyObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDtanjiroObjects1Objects = Hashtable.newFrom({"tanjiro": gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDbauObjects1Objects = Hashtable.newFrom({"bau": gdjs.Cena_32sem_32t_237tuloCode.GDbauObjects1});
gdjs.Cena_32sem_32t_237tuloCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Cena_32sem_32t_237tuloCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("tanjiro"), gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDtanjiroObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32sem_32t_237tuloCode.GDNewSpriteObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Uiscore"), gdjs.Cena_32sem_32t_237tuloCode.GDUiscoreObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDNewSpriteObjects1[i].deleteFromScene(runtimeScene);
}
}{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDUiscoreObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDUiscoreObjects1[i].getBehavior("Text").setText("Score: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("foxy"), gdjs.Cena_32sem_32t_237tuloCode.GDfoxyObjects1);
gdjs.copyArray(runtimeScene.getObjects("tanjiro"), gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDtanjiroObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDfoxyObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1 */
gdjs.copyArray(runtimeScene.getObjects("vida"), gdjs.Cena_32sem_32t_237tuloCode.GDvidaObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDvidaObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDvidaObjects1[i].getBehavior("Animation").setAnimationName("morte");
}
}{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Morte", false);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("tanjiro"), gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1[i].getBehavior("Animation").setAnimationName("lado");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("tanjiro"), gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1[i].getBehavior("Animation").setAnimationName("direita");
}
}}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bau"), gdjs.Cena_32sem_32t_237tuloCode.GDbauObjects1);
gdjs.copyArray(runtimeScene.getObjects("tanjiro"), gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDtanjiroObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDbauObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32sem_32t_237tuloCode.GDbauObjects1 */
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDbauObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDbauObjects1[i].getBehavior("Animation").setAnimationName("aberto");
}
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Vitória", false);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Cena_32sem_32t_237tuloCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewButtonObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewButtonObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDfoxyObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDfoxyObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDvidaObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDvidaObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbauObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbauObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDUiscoreObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDUiscoreObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSpriteObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSpriteObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite3Objects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite3Objects2.length = 0;

gdjs.Cena_32sem_32t_237tuloCode.eventsList0(runtimeScene);
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewButtonObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewButtonObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDfoxyObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDfoxyObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDvidaObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDvidaObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbauObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDbauObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDUiscoreObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDUiscoreObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDtanjiroObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSpriteObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSpriteObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite3Objects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewSprite3Objects2.length = 0;


return;

}

gdjs['Cena_32sem_32t_237tuloCode'] = gdjs.Cena_32sem_32t_237tuloCode;
