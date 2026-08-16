{ pkgs }: {
  deps = [
    pkgs.nodejs_24
    pkgs.nodePackages.pnpm
    pkgs.git
  ];
  env = {
    PORT = "3000";
    NODE_ENV = "development";
  };
}
