# trm-poc

trm poc

# install binaries browsers

npx playwright install

# command to run tests in Bash specifing an environment by default is point to staging:

ENV=staging npx playwright test tests/api/me/accountImproved.spec.js

# command to run test by tag

ENV=staging npx playwright test --grep @smokeUI

# command to run tests in CMD specifing an environment by default is point to staging:

set ENV=staging && npx playwright test tests/api/me/accountImproved.spec.js

# command to run tests in PowerShell specifing an environment by default is point to staging:

$env:ENV="staging"; npx playwright test tests/api/me/accountImproved.spec.js
