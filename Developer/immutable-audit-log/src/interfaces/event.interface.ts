export interface Event {
  id: string;

  actor_id: string;

  action: string;

  resource_type: string;

  resource_id: string;

  before_state?: object;

  after_state?: object;

  ip_address?: string;

  user_agent?: string;

  timestamp: string;
}
