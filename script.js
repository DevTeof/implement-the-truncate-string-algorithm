function truncateString(string, cut) {
  if(string.length > cut) {
    return string.slice(0, cut) + "...";
  } else {
    return string;
  }
}

console.log(truncateString("A-tisket a-tasket A green and yellow basket", 8));
