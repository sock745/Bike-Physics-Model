% BikeSketch.m  -  stick drawing of a bike frame with a rider on it.
% No buttons. Change the numbers in sections 1-3, then press Run.
% All lengths in mm, all angles in degrees.
% (0,0) is the bottom bracket (where the cranks spin). x = forward, y = up.
clear; clc; close all;

%% 1. FRAME NUMBERS
stack     = 565;   % BB up to top of head tube
reach     = 385;   % BB forward to top of head tube
headAng   = 73;    % head tube angle
seatAng   = 73.5;  % seat tube angle
headLen   = 150;   % head tube length
seatLen   = 540;   % seat tube length
chainstay = 410;   % BB to rear axle
bbDrop    = 70;    % how far the BB sits below the axles
forkOff   = 45;    % fork offset (rake)
wheelR    = 340;   % wheel + tire radius
crankLen  = 172.5; % crank length

%% 2. RIDER NUMBERS (ANSUR II, average man. Swap in any percentile.)
thigh    = 408;    % trochanterion height - femoral epicondyle height
shin     = 418;    % femoral epicondyle height - ankle bone height
torso    = 540;    % acromial (shoulder) height - trochanterion (hip) height
upperArm = 335;    % acromion-radiale length
foreArm  = 348;    % forearm-to-center-of-grip length
inseam   = 845;    % crotch height

%% 3. HOW HE SITS
saddleH    = 720;  % BB to top of saddle, measured along the seat tube
crankAng   = 90;   % 0 = pedal at top, 90 = pedal forward, 180 = bottom
torsoAng   = 45;   % torso lean, 0 = flat, 90 = bolt upright
stemPlusBar = 180; % how far the hands sit in front of the head tube top
handsUp     = 40;  % how far the hands sit above the head tube top

%% 4. FIND ALL THE POINTS
BB      = [0 0];
htTop   = [reach stack];
htBot   = htTop + headLen*[cosd(headAng) -sind(headAng)];
stTop   = seatLen*[-cosd(seatAng) sind(seatAng)];
rearAx  = [-sqrt(chainstay^2 - bbDrop^2) bbDrop];
% front axle: go down the steering line, then forward by the fork offset, until axle height
down    = [cosd(headAng) -sind(headAng)];
fwd     = [sind(headAng) cosd(headAng)];
L       = (bbDrop - htBot(2) - forkOff*fwd(2)) / down(2);
frontAx = htBot + L*down + forkOff*fwd;

saddle = saddleH*[-cosd(seatAng) sind(seatAng)];
hip    = saddle + [0 70];                          % hip joint sits a bit above the saddle
pedal  = crankLen*[sind(crankAng) cosd(crankAng)];
ankle  = pedal + [-100 80];                        % ankle sits behind and above the pedal
hands  = htTop + [stemPlusBar handsUp];
shoulder = hip + torso*[cosd(torsoAng) sind(torsoAng)];

% knee: the point that is "thigh" from the hip and "shin" from the ankle (two circles meeting)
d = norm(ankle - hip); a = (thigh^2 - shin^2 + d^2)/(2*d); h = sqrt(max(thigh^2 - a^2, 0));
e = (ankle - hip)/d;  knee = hip + a*e + h*[-e(2) e(1)];      % pick the forward solution
if d > thigh + shin, disp('WARNING: leg too short to reach the pedal. Lower the saddle.'); end

% elbow: same trick between shoulder and hands
d2 = norm(hands - shoulder); a2 = (upperArm^2 - foreArm^2 + d2^2)/(2*d2); h2 = sqrt(max(upperArm^2 - a2^2, 0));
e2 = (hands - shoulder)/d2;  elbow = shoulder + a2*e2 + h2*[e2(2) -e2(1)];  % pick the lower solution
if d2 > upperArm + foreArm, disp('WARNING: arms too short to reach the bars. Less reach or more upright torso.'); end

%% 5. DRAW (just lines)
figure('Color','w'); hold on; axis equal; grid on;
t = linspace(0, 2*pi, 100);
plot(rearAx(1) + wheelR*cos(t), rearAx(2) + wheelR*sin(t), 'Color', [.7 .7 .7]);    % wheels
plot(frontAx(1) + wheelR*cos(t), frontAx(2) + wheelR*sin(t), 'Color', [.7 .7 .7]);
seg = @(P, Q, c) plot([P(1) Q(1)], [P(2) Q(2)], c, 'LineWidth', 3);
seg(BB, stTop, 'y');  seg(stTop, htTop, 'y');  seg(BB, htBot, 'y');  seg(htBot, htTop, 'y');   % front triangle
seg(BB, rearAx, 'g'); seg(stTop, rearAx, 'g');                                                  % rear triangle
seg(htBot, frontAx, 'b'); seg(stTop, saddle, 'b'); seg(htTop, hands, 'b'); seg(BB, pedal, 'b'); % fork, post, stem, crank
seg(hip, knee, 'r'); seg(knee, ankle, 'r'); seg(ankle, pedal, 'r');                            % leg
seg(hip, shoulder, 'r'); seg(shoulder, elbow, 'r'); seg(elbow, hands, 'r');                    % torso + arm
plot(shoulder(1) + 60, shoulder(2) + 120, 'ro', 'MarkerSize', 25);                                % head
plot([-800 1000], [bbDrop - wheelR, bbDrop - wheelR], 'Color', [.8 .8 .8]);                       % ground
title('Black = frame, Blue = parts, Red = rider'); xlabel('x (mm)'); ylabel('y (mm)');

%% 5b. DIMENSIONS (outside the bike) + NODE TABLE
dc = [1 0.55 0.2];               % orange dimensions
tc = [0.85 0.85 0.85];           % light grey text
yG = bbDrop - wheelR;            % ground height
xR = frontAx(1) + wheelR + 80;   % right margin (stack)
xL = rearAx(1) - wheelR - 80;    % left margin (BB drop)
yT = stack + 200;                % top margin (reach)
yB = yG - 80;                    % bottom margin (wheelbase)
xlim([xL-260, xR+260]);  ylim([yB-120, max(shoulder(2)+250, yT+150)]);

dl = @(P,Q) plot([P(1) Q(1)],[P(2) Q(2)],'-','Color',dc,'LineWidth',1.3);   % dimension line
ex = @(P,Q) plot([P(1) Q(1)],[P(2) Q(2)],':','Color',dc,'LineWidth',0.8);   % extension line
dt = @(P,s,ha) text(P(1),P(2),s,'Color',dc,'FontSize',10,'FontWeight','bold','HorizontalAlignment',ha);

ex(htTop,[xR stack]); ex(BB,[xR 0]); dl([xR 0],[xR stack]);                 % stack (right)
dt([xR+20 stack/2], sprintf('stack %.0f',stack), 'left');
ex([0 stack],[0 yT]); ex(htTop,[reach yT]); dl([0 yT],[reach yT]);         % reach (top)
dt([reach/2 yT+40], sprintf('reach %.0f',reach), 'center');
ex(rearAx,[xL bbDrop]); ex(BB,[xL 0]); dl([xL 0],[xL bbDrop]);             % BB drop (left)
dt([xL-20 bbDrop/2], sprintf('BB drop %.0f',bbDrop), 'right');
ex(rearAx,[rearAx(1) yB]); ex(frontAx,[frontAx(1) yB]); dl([rearAx(1) yB],[frontAx(1) yB]);   % wheelbase (bottom)
dt([(rearAx(1)+frontAx(1))/2 yB-45], sprintf('wheelbase %.0f', frontAx(1)-rearAx(1)), 'center');

% numbered nodes + coordinate table (top-left)
N = {'BB',BB; 'ST top',stTop; 'HT top',htTop; 'HT bot',htBot; 'Rear axle',rearAx; 'Front axle',frontAx};
rows = cell(size(N,1),1);
for i = 1:size(N,1)
    P = N{i,2};
    plot(P(1),P(2),'o','MarkerSize',15,'MarkerFaceColor',[.15 .15 .15],'MarkerEdgeColor',dc,'LineWidth',1.5);
    text(P(1),P(2),num2str(i),'Color',dc,'FontSize',8,'FontWeight','bold','HorizontalAlignment','center');
    rows{i} = sprintf('%d  %-10s %6.0f %6.0f', i, N{i,1}, P(1), P(2));
end
a = axis;
text(a(1)+30, a(4)-30, [{'#  node            x      y'}; rows], 'FontName','Consolas', ...
     'FontSize',9,'Color',tc,'VerticalAlignment','top');

% angled lengths + angles (top-right)
info = {sprintf('seat tube   %4.0f', seatLen), sprintf('saddle ht   %4.0f', saddleH), ...
        sprintf('head tube   %4.0f', headLen), sprintf('chainstay   %4.0f', chainstay), ...
        sprintf('HTA %.1f°  STA %.1f°', headAng, seatAng)};
text(a(2)-30, a(4)-30, info, 'FontName','Consolas','FontSize',9,'Color',tc, ...
     'VerticalAlignment','top','HorizontalAlignment','right');

%% 6. NUMBERS WORTH CHECKING
kneeBend = 180 - acosd(dot(hip - knee, ankle - knee) / (norm(hip - knee)*norm(ankle - knee)));
fprintf('Knee bend right now: %.0f deg (aim for 25-35 deg when crankAng = 180)\n', kneeBend);
fprintf('Saddle height / inseam: %.3f (rule of thumb 0.883)\n', saddleH/inseam);
fprintf('Wheelbase: %.0f mm\n', frontAx(1) - rearAx(1));
fprintf('\nFrame points for your truss / Onshape (x, y):\n');
fprintf('  BB            %7.1f %7.1f\n', BB);
fprintf('  Seat tube top %7.1f %7.1f\n', stTop);
fprintf('  Head tube top %7.1f %7.1f\n', htTop);
fprintf('  Head tube bot %7.1f %7.1f\n', htBot);
fprintf('  Rear axle     %7.1f %7.1f\n', rearAx);
fprintf('  Front axle    %7.1f %7.1f\n', frontAx);