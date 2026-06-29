export function validateEvent(data: any) {
  const errors = [];

  const required = ["actor_id", "action", "resource_type", "resource_id"];

  required.forEach((field) => {
    if (!data[field]) {
      errors.push({
        field,
        message: `${field} is required.`,
        code: "MISSING_FIELD",
      });
    }
  });

  if (data.actor_id && typeof data.actor_id !== "string") {
    errors.push({
      field: "actor_id",
      message: "Must be string",
      code: "INVALID_TYPE",
    });
  }

  return errors;
}
