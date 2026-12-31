api.controller = function($interval, $scope) {
  var c = this;

  // Ask the server again every 15 seconds, so the page changes without a reload.
  var timer = $interval(function() {
    c.server.refresh();
  }, 15000);

  $scope.$on('$destroy', function() {
    $interval.cancel(timer);
  });
};