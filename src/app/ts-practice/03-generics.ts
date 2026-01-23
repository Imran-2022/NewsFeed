// generic interface.............................

interface ApiResponse<T> {
  data: T;
  status: number;
}

// generic function..............................

function ok<T>(data: T): ApiResponse<T> {
  return { data, status: 200 };
}

// type interface in action. 

export function runGenericsDemo(): void {
  const r1 = ok({ id: 1, title: "News" });
  const r2 = ok<string>("hello");
  console.log(r1.data.title);
  console.log(r2.data.toUpperCase());
}