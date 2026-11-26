import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IEventsModel } from "./events.model";

export const selectEventsState = createFeatureSelector<IEventsModel>("events");

export const selectEventsByType = (type: string) =>
    createSelector(selectEventsState, (state) =>
        ({
            ...state,
            events: state.events.filter((event) => event.type === type)
        })
    );

export const selectEventsByCurrentDate = (currentDate: Date = new Date()) =>
    createSelector(selectEventsState, (state) => {
        return {
            ...state,
            events: state.events.filter((event) => {
                const eventDate = new Date(event.date);

                return !Number.isNaN(eventDate.getTime())
                    && eventDate.getDate() === currentDate.getDate()
                    && eventDate.getMonth() === currentDate.getMonth();
            })
        };
    });