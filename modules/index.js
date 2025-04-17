module.exports = {
    refreshToken: require("./refresh-token"),
    ...require('./admin'),
    ...require('./blog')
}