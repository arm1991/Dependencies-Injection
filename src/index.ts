import type { User, ApiConfig } from "./types";
import { createIoCContainer } from "./ioc";

const renderUsers = async (ioc: ReturnType<typeof createIoCContainer>) => {
  const usersService = ioc.resolve("users");
  const users = await usersService.getUsers();

  const listNode = document.getElementById("users-list");

  users.forEach((user: User) => {
    const listItemNode = document.createElement("li");

    listItemNode.innerHTML = user.name;
    listNode?.appendChild(listItemNode);
  });
};

const app = () => {
  const config = (window as any).__CONFIG__;
  delete (window as any).__CONFIG__;

  const ioc = createIoCContainer(config.api as ApiConfig);
  ioc.resolve("logger").info("Page is loaded.");
  renderUsers(ioc);
};

window.onload = (_event: Event) => {
  app();
};
