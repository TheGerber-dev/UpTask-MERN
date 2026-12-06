import color from 'colors'
import server from "./server";

const port = process.env.PORT || 4000;
server.listen(port, () => {
    console.log(color.cyan.bold(`Server listening on http://localhost:${port}`));
})