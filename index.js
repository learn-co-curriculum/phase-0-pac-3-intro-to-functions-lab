function shout(string) {
  return string.toUpperCase();
}

function whisper(string) {
  return string.toLowerCase();
}

function logShout(string) {
  console.log(shout(string));
}

function logWhisper(string) {
  console.log(whisper(string));
}

function sayHiToHeadphonedRoommate(string) {
  if (string === string.toLowerCase()) {
    return "I can't hear you!";
  } else if (string === string.toUpperCase()) {
    return "YES INDEED!";
  }
  switch (true) {
    case string === string.toLowerCase():
      return "I can't hear you!";
    case string === string.toUpperCase():
      return "YES INDEED!";
    case string === "Let's have dinner together!":
      return "I would love to!";
  }
}
