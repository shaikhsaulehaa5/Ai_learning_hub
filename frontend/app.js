const SUPABASE_URL = "https://kfjjilempzquwrkzlmqo.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_tFdhTRCAigrWJov8Mza_kQ_meRp-m9O";

const accountForm = document.querySelector("#accountForm");
const accountStatus = document.querySelector("#accountStatus");
const signUpButton = document.querySelector("#signUpButton");
const signInButton = document.querySelector("#signInButton");
const signedInPanel = document.querySelector("#signedInPanel");
const signedInMessage = document.querySelector("#signedInMessage");
const signOutButton = document.querySelector("#signOutButton");
const accountNavLink = document.querySelector("#accountNavLink");
let welcomePanelTimer;
let welcomeFadeTimer;
const hubSupabaseClient = window.supabase?.createClient
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;

if (hubSupabaseClient) {
    window.hubSupabaseClient = hubSupabaseClient;
}

if (accountNavLink && hubSupabaseClient) {
    hubSupabaseClient.auth.getSession().then(({ data }) => {
        if (data.session?.user) {
            accountNavLink.textContent = "My account";
            accountNavLink.href = accountForm ? "#my-learning" : "index.html#my-learning";
        }
    });
}

if (accountForm && hubSupabaseClient) {
    const supabaseClient = hubSupabaseClient;

    const progressPanel = document.querySelector("#progressPanel");
    const myLearningSection = document.querySelector("#my-learning");
    const quizProgress = document.querySelector("#quizProgress");
    const lessonProgress = document.querySelector("#lessonProgress");
    const taskProgress = document.querySelector("#taskProgress");

    async function loadLearningProgress(userId) {
        if (!progressPanel || !quizProgress || !lessonProgress || !taskProgress) return;

        myLearningSection.hidden = false;
        progressPanel.hidden = false;
        quizProgress.textContent = "Loading your saved quiz score…";
        lessonProgress.textContent = "Loading completed lessons…";
        taskProgress.textContent = "Loading completed tasks…";

        const { data, error } = await supabaseClient
            .from("learning_progress")
            .select("activity_key, completed, score, total_questions")
            .eq("user_id", userId);

        if (error) {
            quizProgress.textContent = "Could not load progress: " + error.message;
            lessonProgress.textContent = "Lesson progress could not be loaded.";
            taskProgress.textContent = "Task progress could not be loaded.";
            return;
        }

        const savedRows = data || [];
        const quiz = savedRows.find((row) => row.activity_key === "ai-quiz");
        const lessonKeys = ["lesson-ai", "lesson-ml", "lesson-genai"];
        const completedLessons = savedRows.filter(
            (row) => lessonKeys.includes(row.activity_key) && row.completed
        ).length;
        const completedTask = savedRows.find(
            (row) => row.activity_key === "task-spam-filter" && row.completed
        );

        if (!quiz) {
            quizProgress.textContent = "No quiz score saved yet. Take the AI quiz to begin.";
        } else {
            quizProgress.textContent =
                "Latest quiz score: " + quiz.score + " out of " + quiz.total_questions + ".";
        }

        lessonProgress.textContent = "Lessons completed: " + completedLessons + " of " + lessonKeys.length + ".";
        taskProgress.textContent = completedTask
            ? "Spam Filter task completed · " + completedTask.score + " of " + completedTask.total_questions + " predictions correct."
            : "Hands-on tasks completed: 0 of 1. Try the Spam Filter lab from the Machine Learning page.";
    }

    function showSignedInState(user) {
        window.clearTimeout(welcomePanelTimer);
        window.clearTimeout(welcomeFadeTimer);
        accountForm.hidden = true;
        signedInPanel.hidden = false;
        signedInPanel.classList.remove("is-visible");
        signOutButton.hidden = false;
        if (accountNavLink) {
            accountNavLink.textContent = "My account";
            accountNavLink.href = "#my-learning";
        }
        signedInMessage.textContent = `You’re signed in as ${user.email}. Your learning journey is ready.`;
        loadLearningProgress(user.id);
        window.requestAnimationFrame(() => signedInPanel.classList.add("is-visible"));
        welcomePanelTimer = window.setTimeout(() => {
            signedInPanel.classList.remove("is-visible");
            welcomeFadeTimer = window.setTimeout(() => {
                signedInPanel.hidden = true;
            }, 450);
        }, 5000);
    }

    supabaseClient.auth.getSession().then(({ data, error }) => {
        if (error) {
            accountStatus.textContent = `Could not check your sign-in: ${error.message}`;
            return;
        }
        if (data.session?.user) showSignedInState(data.session.user);
    });

    function getAccountCredentials() {
        if (!accountForm.reportValidity()) return null;

        return {
            email: document.querySelector("#accountEmail").value.trim(),
            password: document.querySelector("#accountPassword").value
        };
    }

    signUpButton?.addEventListener("click", async () => {
        const credentials = getAccountCredentials();
        if (!credentials) return;

        signUpButton.disabled = true;
        accountStatus.textContent = "Creating your account…";

        try {
            const { data, error } = await supabaseClient.auth.signUp({
                email: credentials.email,
                password: credentials.password,
                options: { emailRedirectTo: window.location.href.split("?")[0] }
            });

            if (error) throw error;
            if (data.session?.user) {
                showSignedInState(data.session.user);
            } else {
                accountStatus.textContent = "Account created. Check your email for a confirmation link before signing in.";
            }
        } catch (error) {
            accountStatus.textContent = `Sign-up failed: ${error.message}`;
        } finally {
            signUpButton.disabled = false;
        }
    });

    signInButton?.addEventListener("click", async () => {
        const credentials = getAccountCredentials();
        if (!credentials) return;

        signInButton.disabled = true;
        accountStatus.textContent = "Signing you in…";

        try {
            const { data, error } = await supabaseClient.auth.signInWithPassword({
                email: credentials.email,
                password: credentials.password
            });

            if (error) throw error;
            showSignedInState(data.user);
        } catch (error) {
            accountStatus.textContent = `Sign-in failed: ${error.message}`;
        } finally {
            signInButton.disabled = false;
        }
    });

    signOutButton?.addEventListener("click", async () => {
        signOutButton.disabled = true;
        signedInMessage.textContent = "Signing you out…";

        try {
            const { error } = await supabaseClient.auth.signOut();
            if (error) throw error;
            window.clearTimeout(welcomePanelTimer);
            window.clearTimeout(welcomeFadeTimer);
            signedInPanel.hidden = true;
            signedInPanel.classList.remove("is-visible");
            progressPanel.hidden = true;
            myLearningSection.hidden = true;
            accountForm.hidden = false;
            signOutButton.hidden = true;
            if (accountNavLink) {
                accountNavLink.textContent = "Sign in / Register";
                accountNavLink.href = "#account";
            }
            accountStatus.textContent = "You’re signed out.";
        } catch (error) {
            signedInMessage.textContent = `Could not sign out: ${error.message}`;
        } finally {
            signOutButton.disabled = false;
        }
    });
} else if (accountForm && accountStatus) {
    accountStatus.textContent = "Account sign-in could not start. Check that Supabase is configured.";
}

const tutorForm = document.querySelector("#tutorForm");

tutorForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const question = document.querySelector("#tutorQuestion").value.trim();
    const status = document.querySelector("#tutorStatus");
    const answer = document.querySelector("#tutorAnswer");
    const button = document.querySelector("#tutorSubmit");
    if (!question) return;

    button.disabled = true;
    answer.className = "tutor-answer";
    answer.textContent = "";
    status.textContent = "Thinking through your question…";

    try {
        const response = await fetch("https://ai-learning-hub-orku.onrender.com/api/ask", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "The tutor could not answer right now.");
        answer.textContent = data.answer;
        answer.className = "tutor-answer visible";
        status.textContent = "Want to explore another question?";
    } catch (error) {
        answer.textContent = error.message;
        answer.className = "tutor-answer visible error";
        status.textContent = "Please try again in a moment.";
    } finally {
        button.disabled = false;
    }
});
async function loadLessons() {
    const lessonList = document.querySelector("#lesson-list");

    if (!lessonList) return;

    try {
        const response = await fetch("https://ai-learning-hub-orku.onrender.com/api/lessons");

        if (!response.ok) {
            throw new Error("Could not load lessons");
        }

        const data = await response.json();
        const cards = lessonList.querySelectorAll(".topic-card");

        data.lessons.forEach((lesson, index) => {
            const title = cards[index]?.querySelector("h3");

            if (title) {
                title.textContent = lesson.title;
            }
        });

        const intro = document.querySelector("#topics .section-text");

        if (intro) {
            intro.textContent = data.lessons.length + " lessons available. Choose a topic to begin.";
        }
    } catch (error) {
        console.error("Lesson loading error:", error);
    }
}

loadLessons();
