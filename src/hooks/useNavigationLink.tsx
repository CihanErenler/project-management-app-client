import useApp from "./useApp";

const useNavigationLink = (path: string) => {
  const { selectedProject } = useApp();
  const navigationLink = `/app/${selectedProject}/${path}`;
  return navigationLink;
};

export default useNavigationLink;
