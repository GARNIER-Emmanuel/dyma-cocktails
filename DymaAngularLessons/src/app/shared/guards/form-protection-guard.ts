import { CanDeactivateFn } from "@angular/router";
import { User } from "../../lessons/11-router/views/users/views/user/user";

export const formProtectionGuard: CanDeactivateFn<User> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  const canINavigate = component.canDeactivate();

  return canINavigate;
};
