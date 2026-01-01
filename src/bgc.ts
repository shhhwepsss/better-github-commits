#!/usr/bin/env node
import { program } from "commander";
import inquirer from "inquirer";
import chalk from "chalk";
import { OPTIONS } from "./config/options";
import { execSync } from "node:child_process";

program
  .option(
    "-b, --breaking-change",
    "Use this flag if your change contains breaking change",
  )
  .option(
    "--ds, --disable-stage",
    "Use this flag to stage all files before commit",
  )
  .action(async (options) => {
    const answers = await inquirer.prompt([
      {
        type: "expand",
        default: "f",
        expanded: true,
        name: "commitType",
        message: "Choose commit type",
        choices: OPTIONS.map(({ command, description, key }) => ({
          key,
          value: command,
          name: `${command.toUpperCase()}: ${description}`,
        })),
      },
      {
        type: "input",
        name: "commitMessage",
        message: "Type commit message",
        validate: (input: string) =>
          input.length > 0 ? true : "Commit message must not be empty",
      },
    ]);

    const isBreakingChange = options.breakingChange || options.b;
    if (!options.ds && !options.disableStage) {
      execSync(String.raw`git add .`, { stdio: "inherit" });
    }

    const commitMessage = `${answers.commitType}${isBreakingChange ? "!" : ""}: ${answers.commitMessage}`;

    execSync(`git commit -am "${commitMessage}"`, { stdio: "inherit" });
    console.log(chalk.green(`Applied commit: "${commitMessage}"`));
  });

program.parseAsync(process.argv);
