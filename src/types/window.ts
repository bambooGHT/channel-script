import VideoJs from "video.js";
declare global {
  const videojs: typeof VideoJs;
  const showDirectoryPicker: (value: any) => Promise<FileSystemDirectoryHandle>;
  interface XMLHttpRequest {
    _url: string;
  }
  interface Window {
    apiPrefix: string;
    Authorization: string;
    fcId: string;
<<<<<<< HEAD
    domandContentAccess: {
      id: string;
      url: string;
    };
=======
>>>>>>> bf454e96a9585b3380a9be0faf40730e64944cf3
  }
}

export { };