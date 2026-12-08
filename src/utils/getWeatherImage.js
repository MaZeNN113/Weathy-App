export function getWeatherImage(code) {
  if (code === 1000) {
    return 'clear';
  } else if (code === 1003) {
    return 'partly_cloudy';
  } else if (code === 1006 || code === 1009) {
    return 'cloudy';
  } else if (code === 1012) {
    return 'haze';
  } else if (
    code === 1276 ||
    code === 1273 ||
    code === 1243 ||
    code === 1240 ||
    code === 1201 ||
    code === 1198 ||
    code === 1095 ||
    code === 1192 ||
    code === 1189 ||
    code === 1186 ||
    code === 1183 ||
    code === 1180 ||
    code === 1063
  ) {
    return 'rain';
  } else if (code === 1135 || code === 1147) {
    return 'fog';
  } else if (code === 1087) {
    return 'thunderstorm';
  } else if (
    code === 1066 ||
    code === 1282 ||
    code === 1258 ||
    code === 1225 ||
    code === 1222 ||
    code === 1219 ||
    code === 1216 ||
    code === 1213 ||
    code === 1210 ||
    code === 1114
  ) {
    return 'snow';
  } else {
    return 'sunrise';
  }
}
