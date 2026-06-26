import { Event } from "../interfaces/event.interface";

const events: Event[] = [];

export function saveEvent(data: any) {
  const event: Event = {
    id: crypto.randomUUID(),

    timestamp: new Date().toISOString(),

    actor_id: data.actor_id,

    action: data.action,

    resource_type: data.resource_type,

    resource_id: data.resource_id,

    before_state: data.before_state,

    after_state: data.after_state,

    ip_address: data.ip_address,

    user_agent: data.user_agent,
  };

  events.push(event);

  return event;
}
