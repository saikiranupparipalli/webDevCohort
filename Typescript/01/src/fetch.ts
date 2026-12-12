import axios, {isAxiosError} from "axios";

interface type {
  userId: number;
  id: number;
  title: string;
  body: string;
}
const fetchData = async () => {
  try {
    const response = await axios.get<type[]>(
      "https://jsonplaceholder.typicode.com/posts",
    );
    console.log(response.data[0]);
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      console.log(error.response?.status);
    }
  }

};

fetchData()