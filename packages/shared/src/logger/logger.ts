import pino from 'pino'
import {config} from "dotenv"
import {resolve } from "node:path"

const envPath = resolve(process.cwd() , ".env");
config({ path : envPath})



// this is the pino base wrapper setting the level according to the severity need.

// Level Name	Pino Number	When to use it	Real-world example
// fatal	60	The app crashed and cannot recover.	"Database connection completely lost, shutting down"
// error	50	Something broke for a user, needs attention.	"Payment failed for user 123"
// warn	40	Weird behavior, not broken yet, keep an eye on it.	"API response took 4 seconds (slow)"
// info	30	Normal, expected business events (Default).	"User 123 logged in" or "Order #99 created"
// debug	20	Extra details useful while coding/debugging.	"Fetching user from Redis cache..."
// trace	10	Super noisy, step-by-step execution details.	"Entering calculateTax() with input: 500"

export const logger = pino({
    level : process.env.LOG_LEVLE || "info" ,

})

