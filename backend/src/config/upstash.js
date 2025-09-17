import {Ratelimit} from "@upstash/ratelimit";

import {Redis} from "@upstash/redis";
import dotenv from "dotenv";
dotenv.config();

//! Here we want create the ratelimiter that allows 10 requests per 20 sec

export const ratelimit = new Ratelimit({
    redis:Redis.fromEnv(),
    limiter:Ratelimit.slidingWindow(10,"20 s")
})