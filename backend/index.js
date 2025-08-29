import express from "express"
import cors from "cors"
import bcrypt from "bcrypt"
import { users } from "./users.js"
const { log } = console

const PORT = 3_000
const app = express()

const salt = 12

const hash = await bcrypt.hash( users, salt )

app.use( express.json() )

app.post( "/login", ( req, res ) => {

	const { username, password } = req.body

	const user = ranoniTop( username, password )

	if ( user === null ) {

		res.send( "User not found!" )
		return
	}

	res.send( "Successfull!" )
} )

app.listen( PORT, () => console.info( PORT ) )

//

 async function ranoniTop( username, password ) {

	for ( const user of users ) {

		const option = await bcrypt.compare( password, hash )
		if ( user.username === username && option === true ) {

			return user
		}
	}

	return null
}
