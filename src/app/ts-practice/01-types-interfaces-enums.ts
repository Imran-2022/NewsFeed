type UserId = number;

interface User {
  id: UserId;
  name: string;
  isActive: boolean;
  role: Role;
}

enum Role {
  Admin = "ADMIN",
  Editor = "EDITOR",
  Viewer = "VIEWER",
}

const users: User[] = [
  { id: 1, name: "Imran", isActive: true, role: Role.Admin },
  { id: 2, name: "Rafi", isActive: false, role: Role.Viewer },
];

function getActiveUsers(list: User[]): User[] {
  return list.filter(u => u.isActive);
}

function canEdit(role: Role): boolean {
  return role === Role.Admin || role === Role.Editor;
}

export function runTypesDemo(): void {
  console.log("active:", getActiveUsers(users));
  console.log("canEdit(Admin):", canEdit(Role.Admin));
  console.log("canEdit(Viewer):", canEdit(Role.Viewer));
}