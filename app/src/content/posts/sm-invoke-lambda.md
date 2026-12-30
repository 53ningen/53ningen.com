---
title: "Lambda 関数を Invoke するだけの State Machine"
date: "2019-03-04T04:35:45+09:00"
updated: "2024-12-31T02:54:37+09:00"
category: "Programming"
tags: ["StepFunctions", "Lambda"]
---
```
{
  "Comment": "Just Invoke A Lambda Function",
  "StartAt": "Invoke Lambda Function",
  "States": {
    "Invoke Lambda Function": {
      "Type": "Task",
      "Resource": "(Lambda Function の ARN)",
      "Retry" : [
        {
          "ErrorEquals": [ "States.ALL" ],
          "IntervalSeconds": 30,
          "MaxAttempts": 3,
          "BackoffRate": 1.333
        }
      ],
      "End": true
    }
  }
}
```
