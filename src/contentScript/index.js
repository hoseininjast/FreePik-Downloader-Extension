function GetLinks(){
  var res = getElementByXPath('/html/body/div/div[1]/main/div[2]/div[2]/div/div/div/img')

  if (res){
    const Link = res.src;

    console.log(Link)


    chrome.runtime.sendMessage({ type: 'Link', 'Link': Link })
  }


}



function getElementByXPath(path) {
  return new XPathEvaluator()
    .createExpression(path)
    .evaluate(document, XPathResult.FIRST_ORDERED_NODE_TYPE)
    .singleNodeValue
}


GetLinks();
