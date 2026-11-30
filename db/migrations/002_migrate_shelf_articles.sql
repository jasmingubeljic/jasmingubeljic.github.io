insert into articles (slug, title, content, sort_order) values
  (
    'debounce-function-issue-in-useEffect',
    'Debounce Function Issue in useEffect',
    '{
  "type": "doc",
  "content": [
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "Let''s say we want to make a fetch API call each time the query parameter changes. We''re also going to add a debouncer because these changes can happen quickly. Here’s what our starting code looks like:"
        }
      ]
    },
    {
      "type": "codeBlock",
      "attrs": {
        "language": "javascript"
      },
      "content": [
        {
          "type": "text",
          "text": "// doesn''t work\nuseEffect(() => {\n  debounce(() => {\n    fetchData(queryParamValue)\n  }, 500)\n}, [queryParamValue])"
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "The problem here is that the debouncer doesn''t perform any meaningful action; it merely delays each "
        },
        {
          "type": "text",
          "text": "useEffect",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": " execution by 500 ms."
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "To address this issue, we need to refactor the code and utilize the "
        },
        {
          "type": "text",
          "text": "useCallback",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": " React hook:"
        }
      ]
    },
    {
      "type": "codeBlock",
      "attrs": {
        "language": "javascript"
      },
      "content": [
        {
          "type": "text",
          "text": "// step 1: refactoring\nuseEffect(() => {\n    onQueryHandler()\n}, [queryParamValue])\n\nconst onQueryHandler = useCallback(\n   debounce(() => {\n    fetchData(queryParamValue)\n  }, 500),\n[]);"
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "The debouncer is working now, and we are using "
        },
        {
          "type": "text",
          "text": "useCallback",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": " without any dependencies. This means we won''t get the latest value of "
        },
        {
          "type": "text",
          "text": "queryParamValue",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": ". This is fine if we don''t need to send it''s value to the backend with the "
        },
        {
          "type": "text",
          "text": "fetchData",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": " function. However, in our case, we do need to send it to the server."
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "If we add "
        },
        {
          "type": "text",
          "text": "queryParamValue",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": " to the dependencies of "
        },
        {
          "type": "text",
          "text": "useCallback",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": ", we will face the same issue again. Therefore, we will leave the dependencies empty as it is."
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "We can pass the latest "
        },
        {
          "type": "text",
          "text": "queryParamValue",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": " as a parameter in "
        },
        {
          "type": "text",
          "text": "onQueryHandler",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": " within "
        },
        {
          "type": "text",
          "text": "useEffect",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": ":"
        }
      ]
    },
    {
      "type": "codeBlock",
      "attrs": {
        "language": "javascript"
      },
      "content": [
        {
          "type": "text",
          "text": "// step 2: passing value as an argument\nuseEffect(() => {\n    onQueryHandler(queryParamValue)\n}, [queryParamValue])\n\nconst onQueryHandler = useCallback(\n  debounce(queryParamValue => {\n    fetchData(queryParamValue)\n  }, 500),\n[]);"
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "Now, our debouncer function is working perfectly!"
        }
      ]
    }
  ]
}'::jsonb,
    1
  ),
  (
    'accessing-localhost-from-different-devices',
    'Accessing Localhost from Different Devices',
    '{
  "type": "doc",
  "content": [
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "Front-end web developers use responsive simulators in their browsers when developing responsive layouts. This handy feature can be accessed by the shortcut "
        },
        {
          "type": "text",
          "text": "Super/Command/Control + Shift + M",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": " in both Chrome and Firefox. The device toggle view is particularly useful for easily switching between various device sizes during the development process."
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "Occasionally, I experience unexpected layout issues when testing on actual devices. Now, when I work on responsive design for small screens, I use real mobile device for development. It turns out that reaching the Localhost server from any device in the same network is quite straightforward."
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "Obvioustly reaching "
        },
        {
          "type": "text",
          "text": "localhost:3000",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": " from another device won''t work. We need to figure out the correct IP address of the development machine."
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "Inside the Terminal we can enter the following command for respective OS:"
        }
      ]
    },
    {
      "type": "codeBlock",
      "attrs": {
        "language": "javascript"
      },
      "content": [
        {
          "type": "text",
          "text": "// Linux Desktop\nnmcli device show\n\n// Mac OS\nifconfig\n\n// Windows\nipconfig"
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "We get some data returned, and we are interested in IPv4 Address (example: "
        },
        {
          "type": "text",
          "text": "192.168.X.X",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": "). In our case server is running on port 3000, we''ll add "
        },
        {
          "type": "text",
          "text": ":3000",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": " to ip address. We can now access localhost development server by visiting: "
        },
        {
          "type": "text",
          "text": "192.168.X.X:3000",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": " from any other device."
        }
      ]
    }
  ]
}'::jsonb,
    2
  ),
  (
    'push-footer-to-the-bottom',
    'Push Footer to the Bottom',
    '{
  "type": "doc",
  "content": [
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "If the main html element has very little content, you might see that the footer isn''t at the bottom. Luckily, there''s a simple way to move the footer down without needing to add more stuff or make a bunch of CSS styles."
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "Let''s say our "
        },
        {
          "type": "text",
          "text": "body",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": " element contains "
        },
        {
          "type": "text",
          "text": "header",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": ", "
        },
        {
          "type": "text",
          "text": "main",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": ", and "
        },
        {
          "type": "text",
          "text": "footer",
          "marks": [
            {
              "type": "code"
            }
          ]
        },
        {
          "type": "text",
          "text": ". The easiest solution is to use CSS grid like this:"
        }
      ]
    },
    {
      "type": "codeBlock",
      "attrs": {
        "language": "javascript"
      },
      "content": [
        {
          "type": "text",
          "text": "// most elegant and easiest fix\nbody {\n    display: grid;\n    grid-template-rows: auto 1fr auto;\n    min-height: 100vh;\n}"
        }
      ]
    },
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "CSS grid is the most elegant method to achieve this, even though there are various techniques available. It''s well-supported across most browsers."
        }
      ]
    }
  ]
}'::jsonb,
    3
  )
on conflict (slug) do update set
  title = excluded.title,
  content = excluded.content,
  tags = excluded.tags,
  sort_order = excluded.sort_order;
