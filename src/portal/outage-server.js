(function() {
  // Reads the alarms and prepares what employees may see: the system and the time, nothing else.
  var ONE_DAY = 24 * 60 * 60;

  function secondsSince(value) {
    var start = new GlideDateTime(value);
    var now = new GlideDateTime();
    return Math.max(0, Math.round((now.getNumericValue() - start.getNumericValue()) / 1000));
  }

  function inWords(seconds) {
    var minutes = Math.floor(seconds / 60);
    if (minutes < 1) return 'less than a minute';
    if (minutes === 1) return '1 minute';
    if (minutes < 60) return minutes + ' minutes';
    var hours = Math.floor(minutes / 60);
    if (hours < 48) return hours === 1 ? '1 hour' : hours + ' hours';
    return Math.floor(hours / 24) + ' days';
  }

  // One line per system, even when two tools ring for the same one.
  function readSystems(state, timeField, newestFirst, seen) {
    var list = [];
    var alarm = new GlideRecord('x_2057823_whatchg_alarm');
    alarm.addQuery('state', state);
    alarm.addNotNullQuery('system');
    if (newestFirst) alarm.orderByDesc(timeField);
    else alarm.orderBy(timeField);
    alarm.query();
    while (alarm.next()) {
      var id = alarm.getValue('system');
      var seconds = secondsSince(alarm.getValue(timeField));
      if (newestFirst && seconds > ONE_DAY) break;
      if (seen[id]) continue;
      seen[id] = true;
      list.push({ id: id, name: alarm.getDisplayValue('system'), time: inWords(seconds) });
    }
    return list;
  }

  var seen = {};
  data.down = readSystems('ringing', 'first_seen', false, seen);
  data.repaired = readSystems('cleared', 'sys_updated_on', true, seen);
})();