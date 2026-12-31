var ArticleWriter = Class.create();
ArticleWriter.prototype = {
    initialize: function() {
        this.KNOWN_ERROR_BASE = 'c0a54bac871023000e3dd61e36cb0bcb';
        this.RESOLVED = '6';
        this.CLOSED = '7';
    },

    // The button shows only when the incident is repaired and the team has chosen the cause.
    canPrepare: function(incident) {
        var state = incident.getValue('state');
        if (state !== this.RESOLVED && state !== this.CLOSED) return false;
        return this._findCause(incident) !== null;
    },

    // Returns the article of this incident: { id, number, isNew }. Never writes a second one.
    prepare: function(incident) {
        var existing = this._findArticle(incident);
        if (existing) return existing;

        var cause = this._findCause(incident);
        if (!cause) return null;

        var article = new GlideRecord('kb_knowledge');
        article.initialize();
        article.setValue('kb_knowledge_base', this.KNOWN_ERROR_BASE);
        article.setValue('workflow_state', 'draft');
        article.setValue('source', incident.getUniqueValue());
        article.setValue('cmdb_ci', incident.getValue('cmdb_ci'));
        article.setValue('short_description', (incident.getValue('short_description') || 'Known error').substring(0, 100));
        article.setValue('text', this._writeText(incident, cause));
        var id = article.insert();
        if (!id || !article.get(id)) return null;

        incident.work_notes = 'Knowledge article ' + article.getValue('number') + ' was prepared as a draft. Read it, then publish it.';
        incident.update();
        return { id: id, number: article.getValue('number'), isNew: true };
    },

    _findArticle: function(incident) {
        var article = new GlideRecord('kb_knowledge');
        article.addQuery('source', incident.getUniqueValue());
        article.addQuery('kb_knowledge_base', this.KNOWN_ERROR_BASE);
        article.addQuery('workflow_state', '!=', 'retired');
        article.orderByDesc('sys_created_on');
        article.setLimit(1);
        article.query();
        return article.next() ? { id: article.getUniqueValue(), number: article.getValue('number'), isNew: false } : null;
    },

    _findCause: function(incident) {
        var suspect = new GlideRecord('x_2057823_whatchg_suspect');
        suspect.addQuery('incident', incident.getUniqueValue());
        suspect.addQuery('decision', 'cause');
        suspect.setLimit(1);
        suspect.query();
        return suspect.next() ? suspect : null;
    },

    _writeText: function(incident, cause) {
        var change = cause.change.getRefRecord();
        return '<h2>What happened</h2>' +
            this._line(incident.getValue('short_description')) +
            this._line('System: ' + incident.getDisplayValue('cmdb_ci')) +
            this._line('Opened: ' + incident.getDisplayValue('opened_at') + '. Resolved: ' + incident.getDisplayValue('resolved_at')) +
            '<h2>The cause</h2>' +
            this._line(change.getValue('number') + ': ' + change.getValue('short_description')) +
            this._line('Why we think so: ' + cause.getValue('reason')) +
            '<h2>How it was repaired</h2>' +
            this._line(incident.getValue('close_notes') || 'To complete before publishing.') +
            '<h2>If it happens again</h2>' +
            this._line('Look first at the recent changes on ' + cause.getDisplayValue('changed_ci') + '.');
    },

    // Text typed by people is escaped, so it can never become code inside the article.
    _line: function(text) {
        var safe = String(text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        return '<p>' + safe.replace(/\r?\n/g, '<br />') + '</p>';
    },

    type: 'ArticleWriter'
};
