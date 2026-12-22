import schedule from 'node-schedule';
import { triggerDaily, triggerEvent } from "../controller/integrations.js";
import { getSummary } from "../controller/speedtests.js";

let currentState = "ping";
let job;

export const setState = (state = "ping") => {
    currentState = state;
};

export const sendPing = async (type, message) => {
    await triggerEvent("minutePassed", {type, message});
};

export const sendCurrent = async () => {
    if (currentState === "ping") await sendPing();
};

export const sendError = async (error = "Unknown error") => {
    await triggerEvent("testFailed", error);
};

export const sendRunning = async () => {
    await triggerEvent("testStarted");
};

export const sendFinished = async (data) => {
    await triggerEvent("testFinished", data);
};

export const sendDaily = async () => {
    await triggerDaily(getSummary);
};

export const startTimer = () => {
    job = schedule.scheduleJob('* * * * *', () => {
        sendCurrent();
        sendDaily().catch((e) => console.error("Could not send the daily summary: " + e.message));
    });
};

export const stopTimer = () => {
    if (job !== undefined) {
        job.cancel();
        job = undefined;
    }
};