#!/usr/bin/env node
import { program } from "@naerth/commander-autocomplete";
import inquirer, { Question } from "inquirer";
import chalk from "chalk";
import { OPTIONS } from "./config/options";
import { exec, ExecException, execSync } from "node:child_process";

OPTIONS.map(({ command, description, map }) => {
  program
    .command(command)
    .option(
      "-b, --breaking-change",
      "Use this flag if your change contains breaking change"
    )
    .option(
      "--ds, --disable-stage",
      "Use this flag to stage all files before commit"
    )
    .description(description)
    .action(async (options) => {
      const isBreakingChange = options.breakingChange || options.b;
      if (!options.ds || !options.disableStage) {
        execSync(String.raw`git add .`);
      }
      const answers = await inquirer.prompt([
        {
          type: "input",
          name: "commitMessage",
          message: "Type commit message",
          validate: (input: string) =>
            input.length > 0 ? true : "Commit message must not be empty",
        },
      ]);

      const commitMessage = `${map}${isBreakingChange ? "!" : ""}: ${answers.commitMessage}`;

      execSync(`git commit -am "${commitMessage}"`);
      console.log(chalk.green(`Prepared commit: "${commitMessage}"`));
    });
});

program.parse(process.argv);
