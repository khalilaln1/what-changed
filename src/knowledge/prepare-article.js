var article = new ArticleWriter().prepare(current);
if (article) {
    gs.addInfoMessage(article.isNew
        ? article.number + ' is ready as a draft. Read it, complete it, then publish it.'
        : 'This incident already has an article: ' + article.number + '.');
    action.setRedirectURL('kb_knowledge.do?sys_id=' + article.id);
} else {
    gs.addErrorMessage('The article could not be prepared. Choose the cause first.');
    action.setRedirectURL(current);
}
