(() => {
    const lessonId = document.body.dataset.lessonId;
    const lessonNames = {
        ai: "Artificial Intelligence",
        ml: "Machine Learning",
        genai: "Generative AI"
    };
    const lessonName = lessonNames[lessonId];
    const supabaseClient = window.hubSupabaseClient;
    const main = document.querySelector("main");

    if (!lessonName || !main) return;

    const section = document.createElement("section");
    section.className = "lesson-progress-section";

    const card = document.createElement("div");
    card.className = "lesson-progress-card";

    const eyebrow = document.createElement("p");
    eyebrow.className = "section-label";
    eyebrow.textContent = "YOUR LEARNING JOURNEY";

    const heading = document.createElement("h2");
    heading.textContent = "Finished this lesson?";

    const description = document.createElement("p");
    description.className = "lesson-progress-description";
    description.textContent = `Mark ${lessonName} as complete to update your saved progress.`;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn lesson-complete-button";
    button.textContent = "Mark lesson complete";
    button.disabled = true;

    const status = document.createElement("p");
    status.className = "lesson-progress-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    card.append(eyebrow, heading, description, button, status);
    section.append(card);
    main.append(section);

    let userId = null;

    function showSignInPrompt() {
        status.textContent = "Sign in to save this lesson. ";
        const link = document.createElement("a");
        link.href = "index.html#account";
        link.textContent = "Go to sign in";
        status.append(link);
        button.disabled = true;
    }

    function showCompleted() {
        button.textContent = "Lesson completed ✓";
        button.classList.add("is-complete");
        button.disabled = true;
        status.textContent = "Your completion is saved to your account.";
    }

    async function loadLessonState() {
        if (!supabaseClient) {
            status.textContent = "Could not connect to your learning account. Refresh the page and try again.";
            return;
        }

        try {
            const { data: sessionData, error: sessionError } = await supabaseClient.auth.getSession();
            if (sessionError) throw sessionError;

            if (!sessionData.session?.user) {
                showSignInPrompt();
                return;
            }

            userId = sessionData.session.user.id;
            const { data, error } = await supabaseClient
                .from("learning_progress")
                .select("completed")
                .eq("user_id", userId)
                .eq("activity_key", `lesson-${lessonId}`)
                .maybeSingle();

            if (error) throw error;
            if (data?.completed) {
                showCompleted();
            } else {
                button.disabled = false;
                status.textContent = "Your progress will be saved to your account.";
            }
        } catch (error) {
            status.textContent = "Could not load lesson progress: " + error.message;
        }
    }

    button.addEventListener("click", async () => {
        if (!userId) {
            showSignInPrompt();
            return;
        }

        button.disabled = true;
        button.textContent = "Saving your progress…";
        status.textContent = "";

        try {
            const { error } = await supabaseClient
                .from("learning_progress")
                .upsert({
                    user_id: userId,
                    activity_key: `lesson-${lessonId}`,
                    completed: true,
                    updated_at: new Date().toISOString()
                }, {
                    onConflict: "user_id,activity_key"
                });

            if (error) throw error;
            showCompleted();
        } catch (error) {
            button.disabled = false;
            button.textContent = "Mark lesson complete";
            status.textContent = "Could not save lesson progress: " + error.message;
        }
    });

    loadLessonState();
})();
